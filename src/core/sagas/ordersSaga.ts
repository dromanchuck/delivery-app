import { takeEvery, call, put, all, select, take, delay } from 'redux-saga/effects';
import { Action } from 'redux-actions';

import PushNotificationIOS from '@react-native-community/push-notification-ios';

import { Alert } from 'react-native';
import i18next from 'i18next';

import {
  getOrderStatusSuccess,
  getCurrentOrderSuccess,
  getOrderStatus,
  PickUpStatus,
  getOrderStatusError,
  getCurrentOrderError,
  cancelOrderError,
  ratedOrderErrorAction,
  changePickUpTimeError,
  getOrdersError,
  saveProviderLocation,
  getOrdersSuccess,
  IOrderItem,
  ratedOrderSuccessAction,
  showOrderIsRefreshing,
  abandonOrderError,
  makeReorderError,
  makeReorderSuccess,
  IExtraGroup,
  resetCart,
  getUserRatings,
} from 'core/reducers';

import { ACTIONS } from '../constants';
import { prepareProducts, prepareProvider } from '../helpers';
import { providersService } from 'services/ProvidersService';
import { productsService } from 'services/ProductsService';
import { reportService } from 'services/ReportService';
import { ordersService } from 'services/OrdersService';
import { navigate } from 'services/NavigationService';
import { IState, Notifications, PreparationStatuses, ReceiveType } from 'core/types';
import { isIOS } from 'services/PlatformService';
import { addToCartSaga } from './cart/addToCartSaga';
import { prepareExtras } from 'helpers/products';
import { setOrderItems } from 'core/reducers/OrdersReducer';
import { productItemService } from 'services/ProductItemService';
import { takeEveryWithRace } from './commonSagas';
import { selectCurrentOrder } from 'core/selectors';

import { store } from 'core';
import { calculateCurrentCartSaga } from './cart/calculateCartSaga';
import { appRatingService } from 'services/AppRatingService';
import { flashMessageService } from 'services/FlashMessageService';

export function* getOrdersSaga({ payload: { page, pageInState } }: any) {
  try {
    if (pageInState >= page && page) {
      return;
    }

    const response = yield call(() => ordersService.getOrders(page));

    if (response?.data) {
      yield put(getOrdersSuccess(response.data));
    }

    yield call(() => getOrderStatusSaga());
  } catch (error) {
    yield put(getOrdersError(error));
    reportService.reportError(error);
  }
}

interface IProductRateCurrent extends IOrderItem {
  orderID: number;
  rating: number;
}

function* rateOrderSaga({ payload: { providerRating, productsRating, orderID, providerID } }: any) {
  try {
    const productIds = new Set();
    const productsRequest = productsRating.reduce((acc: [], curr: IProductRateCurrent) => {
      const { product_id, orderID: order_id, rating } = curr;

      if (!productIds.has(product_id)) {
        productIds.add(product_id);
        return [...acc, call(() => productsService.rateProduct(product_id, { order_id, rating }))];
      }

      return acc;
    }, []);

    yield all([
      call(() => providersService.rateProvider(providerID, { order_id: orderID, rating: providerRating })),
      ...productsRequest,
    ]);

    const success = { ratedOrderSuccess: true };
    yield put(ratedOrderSuccessAction(success));
    yield call(() => getOrdersSaga({ type: '', payload: {} }));
    yield call(() =>
      getCurrentOrderSaga({ payload: { orderId: orderID, providerId: providerID, withRefreshing: false }, type: '' }),
    );
    yield put(setOrderItems(null));

    yield delay(3000);
    yield call(() => appRatingService.tryToShowRateAppPopUp(providerRating, productsRating));
  } catch (error) {
    yield put(ratedOrderErrorAction(error));
    reportService.reportError(error);
  }
}

const activeStatuses = [
  PreparationStatuses.NEW,
  PreparationStatuses.ACCEPTED,
  PreparationStatuses.PREPARING,
  PreparationStatuses.FINISHED,
];

export function* getOrderStatusSaga() {
  try {
    const response = yield call(() => ordersService.getOrdersWithFilters());

    if (response && response.data) {
      const { content } = response.data;
      const isEmpty = !content.length;

      if (isIOS) {
        PushNotificationIOS.setApplicationIconBadgeNumber(content.length);
      }

      if (isEmpty) {
        yield put(getOrderStatusSuccess({ showIndicator: false }));
        return;
      }

      const order = content.reduce((acc, current) => {
        const accStatusIndex = activeStatuses.indexOf(acc.status);
        const currentStatusIndex = activeStatuses.indexOf(current.status);

        if (accStatusIndex < currentStatusIndex) {
          return current;
        }

        return acc;
      }, content[0]);

      yield put(
        getOrderStatusSuccess({ showIndicator: true, lastOrder: order, isOnlyOneActiveOrder: content.length === 1 }),
      );
    }
  } catch (e) {
    yield put(getOrderStatusError(e));
    reportService.reportError(e);
  }
}

function* getCurrentOrderSaga({
  payload: { orderId, providerId, withRefreshing = true },
}: Action<{ orderId: number; providerId?: number; withRefreshing?: boolean }>) {
  try {
    if (providerId) {
      if (withRefreshing) {
        yield put(showOrderIsRefreshing(true));
      }

      const [orderResponse, providerResponse]: [any, any] = yield all([
        call(() => ordersService.getOrder(orderId)),
        call(() => providersService.getProviderById(providerId)),
      ]);

      if (orderResponse && providerResponse) {
        const { data } = orderResponse;

        const provider = providerResponse;

        yield put(
          getCurrentOrderSuccess({
            ...data,
            location_name: provider?.data?.location_name,
            working_hours: provider?.data?.working_hours,
            preparation_time: provider?.data?.preparation_time,
            country: provider?.data?.country,
            zip: provider?.data?.postal_code,
            address: provider?.data?.address,
            email: provider?.data?.email,
            phone: provider?.data?.phone,
            max_order_amount: provider?.data?.max_order_amount,
            time_zone: provider?.data?.time_zone,
            coordinates: provider?.data?.coordinates,
          }),
        );

        return;
      }
    }

    if (withRefreshing) {
      yield put(showOrderIsRefreshing(true));
    }

    const order = yield call(() => ordersService.getOrder(orderId));

    if (order) {
      const provider = yield call(() => providersService.getProviderById(order?.data?.provider_id));

      yield put(
        getCurrentOrderSuccess({
          ...order?.data,
          location_name: provider?.data?.location_name,
          working_hours: provider?.data?.working_hours,
          preparation_time: provider?.data?.preparation_time,
          country: provider?.data?.country,
          zip: provider?.data?.postal_code,
          address: provider?.data?.address,
          email: provider?.data?.email,
          phone: provider?.data?.phone,
          max_order_amount: provider?.data?.max_order_amount,
          time_zone: provider?.data?.time_zone,
          coordinates: provider?.data?.coordinates,
        }),
      );
    }
  } catch (e) {
    yield put(getCurrentOrderError(e));
    yield put(showOrderIsRefreshing(false));
    reportService.reportError(e);
  }
}

function* cancelOrderSaga({ payload: orderId }: Action<number>) {
  try {
    yield call(() => ordersService.cancelOrder(orderId));
    yield getOrdersSaga({ payload: { page: 0 } });
    yield getOrderStatusSaga();
  } catch (e) {
    yield put(cancelOrderError(e));
    reportService.reportError(e);
  }
}

function* changePickUpTimeSaga({
  payload: { time, prevTime, orderId, time_zone, date },
}: Action<{
  time: string;
  prevTime: string;
  orderId: number;
  time_zone: string;
  pickUpStatus: PickUpStatus;
  date: string;
}>) {
  try {
    yield call(() => ordersService.changeOrderPickTime(time, prevTime, orderId, time_zone, date));
    yield put(getOrderStatus());
    yield call(() => getCurrentOrderSaga({ payload: { orderId, withRefreshing: false }, type: '' }));
  } catch (e) {
    yield put(changePickUpTimeError(e));
    reportService.reportError(e);
  }
}

function* markAsPickedUpSaga({ payload: orderId }: Action<number>) {
  try {
    yield call(() => ordersService.markAsPickedUp(orderId));
    navigate('OrderModalScreen', { type: Notifications.ORDER_PICKED_UP });
    yield getCurrentOrderSaga({ payload: { orderId }, type: '' });
    yield put(getOrderStatus());
    yield put(getUserRatings());
  } catch (error) {
    reportService.reportError(error);
  }
}

function* abandonOrderSaga({ payload: orderId }: Action<number>) {
  try {
    const currentOrder = yield select(selectCurrentOrder);

    yield call(() => ordersService.abandonOrder(orderId));
    yield getOrdersSaga({ payload: { page: 0 } });
    yield getOrderStatusSaga();
    yield getCurrentOrderSaga({ payload: { orderId, providerId: currentOrder.provider_id }, type: '' });
  } catch (e) {
    reportService.reportError(e);
    yield put(abandonOrderError(e));
  }
}

function* makeReorderSaga({ payload }: Action<any>) {
  const {
    provider_id,
    order_items,
    preparation_time,
    max_order_amount,
    working_hours,
    time_zone,
    currency_code,
    provider_name,
  } = payload;

  try {
    let index = 0;

    while (index < order_items.length) {
      const {
        product_id,
        product_logo_url: imageUrl,
        product_name,
        price,
        quantity,
        product_modifier_group_items,
      } = order_items[index];

      if (product_modifier_group_items.length > 0) {
        const [res, productRes]: [any, any] = yield all([
          call(() => productsService.getProductsExtras(product_id)),
          call(() => productItemService.getProductItem(provider_id, product_id)),
        ]);

        const preparedExtras = prepareExtras(res.data);

        const defaultExtras = preparedExtras.reduce((acc: IExtraGroup[], { extras, extraGroup }: IExtraGroup) => {
          const currentAddedExtras = extras.reduce((acc, extra) => {
            const addedExtras = product_modifier_group_items.find(
              product => product.product_modifier_group_item.item_id === extra.extra_id,
            );

            if (addedExtras) {
              return [...acc, { ...extra, count: addedExtras.quantity / quantity }];
            }

            return acc;
          }, []);

          if (currentAddedExtras.length > 0) {
            return [...acc, { extraGroup, extras: currentAddedExtras }];
          }

          return acc;
        }, []);

        if (productRes?.data?.available) {
          const product = prepareProducts(productRes.data);

          yield call(() =>
            addToCartSaga({
              payload: {
                ...product,
                productId: product_id,
                imageUrl,
                productName: product_name,
                price,
                preparation_time,
                max_order_amount,
                working_hours,
                time_zone,
                providerId: provider_id,
                currency: currency_code,
                count: quantity,
                provider_name,
                extras: defaultExtras,
                isShowMessage: false,
                extraGroups: preparedExtras,
                selectedExtras: defaultExtras,
                providerName: provider_name,
                id: product_id,
                receiveType: ReceiveType.pickUp,
              },
              type: ACTIONS.ADD_TO_CART_REORDER,
            }),
          );
        }
      } else {
        const res = yield call(() => productItemService.getProductItem(provider_id, product_id));
        const product = prepareProducts(res.data);

        if (res?.data?.available) {
          yield call(() =>
            addToCartSaga({
              payload: {
                ...product,
                productId: product_id,
                imageUrl,
                productName: product_name,
                price,
                preparation_time,
                max_order_amount,
                working_hours,
                time_zone,
                providerId: provider_id,
                currency: currency_code,
                count: quantity,
                provider_name,
                extras: [],
                isShowMessage: false,
                providerName: provider_name,
                receiveType: ReceiveType.pickUp,
              },
              type: ACTIONS.ADD_TO_CART_REORDER,
            }),
          );
        }
      }

      index++;
    }

    const cartProducts = yield select(({ cart }: IState) => cart.providers?.products);
    const cartProvider = yield select(({ cart }: IState) => cart.providers);

    if (!cartProvider?.active) {
      Alert.alert(i18next.t('orderStatus:shopDeactivatedTitle'), i18next.t('orderStatus:shopDeactivatedSubTitle'));
      yield put(resetCart());
      return;
    }

    yield navigate('Cart');

    if (cartProducts && cartProducts.length > 0) {
      flashMessageService.showSuccessMessage({ text: 'Added to shopping cart' });
    } else {
      yield put(makeReorderError(new Error('sold out')));
    }
  } catch (e) {
    reportService.reportError(e);

    yield put(makeReorderError(e));
  } finally {
    yield call(() => calculateCurrentCartSaga());
    yield put(makeReorderSuccess());
  }
}

function* checkProviderWhenMakeOrderSaga(action: Action<any>) {
  try {
    const { payload } = action;
    const cartProvider = yield select(({ cart: { providers } }: IState) => providers);
    const { provider_id, provider_name } = payload;

    if (cartProvider?.providerId === provider_id) {
      yield call(() => makeReorderSaga(action));

      return;
    }

    const { providerName } = cartProvider;

    if (!cartProvider?.providerName) {
      yield call(() => makeReorderSaga(action));
      return;
    }

    if (providerName) {
      Alert.alert(
        i18next.language === 'en' ? 'Warning' : 'Warnung',
        i18next.language === 'en'
          ? `Products from ${providerName} will be removed from your shopping cart. Do you want to continue with ${provider_name}?`
          : `Produkte von ${providerName} werden aus deinem Warenkorb gelöscht. Möchtest du mit ${provider_name} fortfahren?`,
        [
          {
            text: i18next.language === 'en' ? 'Cancel' : 'Abbrechen',
            onPress: () => {
              store.dispatch({ type: ACTIONS.CHANGE_CART_PROVIDER_REORDER, payload: false });
            },
          },
          {
            text: i18next.language === 'en' ? 'Continue' : 'Fortfahren',
            onPress: () => {
              store.dispatch({ type: ACTIONS.CHANGE_CART_PROVIDER_REORDER, payload: true });
            },
          },
        ],
      );
    }

    const { payload: changeProvider } = yield take(ACTIONS.CHANGE_CART_PROVIDER_REORDER);

    if (changeProvider) {
      yield put(resetCart());
      yield call(() => makeReorderSaga(action));

      return;
    }

    yield put(makeReorderSuccess());
  } catch (error) {
    reportService.reportError(error);
  }
}

function* deleteOrderHistorySaga() {
  try {
    const response = yield call(() => ordersService.deleteOrderHistory());

    if (response) {
      yield getOrdersSaga({ payload: { page: 0 } });
    }
  } catch (error) {
    reportService.reportError(error);
  }
}

function* deleteOrderSaga({ payload: orderId }: Action<number>) {
  try {
    const response = yield call(() => ordersService.deleteOrder(orderId));
    if (response && response.data) {
      yield getOrdersSaga({ payload: { page: 0 } });
    }
  } catch (e) {
    reportService.reportError(e);
  }
}

function* getOrderItemsSaga({ payload: orderId }: Action<number>) {
  try {
    const response = yield call(() => ordersService.getOrder(orderId));
    if (response && response.data) {
      const { data } = response;

      yield put(
        setOrderItems({
          products: data.order_items,
          provider: {
            backgroundImage: data.provider_logo_url,
            providerName: data.provider_name,
            providerID: data.provider_id,
            can_be_rated: data.can_be_rated,
          },
        }),
      );
    }
  } catch (e) {
    reportService.reportError(e);
  }
}

export function* ordersSaga() {
  yield takeEvery(ACTIONS.GET_CURRENT_ORDER_STATUS, getOrderStatusSaga);
  yield takeEvery(ACTIONS.MAKE_REORDER, checkProviderWhenMakeOrderSaga);
  yield takeEvery(ACTIONS.CANCEL_ORDER, cancelOrderSaga);
  yield takeEvery(ACTIONS.CHANGE_PICK_UP_TIME, changePickUpTimeSaga);
  yield takeEvery(ACTIONS.APPLY_RATE, rateOrderSaga);
  yield takeEvery(ACTIONS.MARK_AS_PICKED_UP, markAsPickedUpSaga);
  yield takeEvery(ACTIONS.ABANDON_ORDER, abandonOrderSaga);
  yield takeEvery(ACTIONS.DELETE_ORDER_HISTORY, deleteOrderHistorySaga);
  yield takeEvery(ACTIONS.DELETE_ORDER, deleteOrderSaga);
  yield takeEvery(ACTIONS.GET_ORDER_ITEMS_FOR_RATINGS, getOrderItemsSaga);
  yield takeEvery(ACTIONS.GET_ORDERS, getOrdersSaga);
  yield* takeEveryWithRace(ACTIONS.GET_CURRENT_ORDER, getCurrentOrderSaga, ACTIONS.RESET_CURRENT_ORDER);
}
