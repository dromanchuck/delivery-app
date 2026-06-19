import { call, put, select, takeEvery } from 'redux-saga/effects';
import { Action } from 'redux-actions';
import 'moment-timezone';
import stripe from 'tipsi-stripe';
import Config from 'react-native-config';

import AsyncStorage from '@react-native-community/async-storage';

import { ACTIONS } from '../../constants';
import { getCartSuccess, getCartError, getUserCards, PaymentMethodType } from 'core/reducers';

import { reportService } from 'services/ReportService';
import {
  setCouponError,
  calculateDiscount,
  UpdatePickUpType,
  setCartCoupons,
  ICartProduct,
  updatePickUp,
} from 'core/reducers/CartReducer';

import { createOrderSaga } from './createOrderSaga';
import { addToCartSaga, updateCartStateSaga } from './addToCartSaga';

import {
  calculateCartSaga,
  calculateCurrentCartSaga,
  calculateDiscountCartSaga,
  changeTipsPercentSaga,
} from './calculateCartSaga';

import {
  selectCartProviders,
  selectCurrentPaymentId,
  selectNeedBags,
  selectNeedCutlery,
  selectPickUpTime,
  selectProductCountAndSum,
  selectTipsPercent,
} from 'core/selectors';

import { ICartOrder, prepareOrder } from 'core/helpers';
import { getDefaultPickupTime } from 'helpers/cart';
import { shoppingCartService } from 'services/ShoppingCartService';
import { IState, ReceiveType } from 'core/types';
import { takeLatestWithRace } from '../commonSagas';
import { getProductTotalSum } from 'helpers/cart';

stripe.setOptions({
  publishableKey: Config.STRIPE_CREDENTIALS,
  merchantId: Config.APPLE_MERCHANT,
  androidPayMode: Config.ANDROID_PAY_MODE,
});

function* resetCartSaga() {
  try {
    yield call(AsyncStorage.removeItem, 'cart');
    yield put(getUserCards());
  } catch (error) {
    reportService.reportError(error);
  }
}

export function* getCartSaga() {
  try {
    const cart = yield call(AsyncStorage.getItem, 'cart');

    if (cart) {
      yield put(getCartSuccess(JSON.parse(cart)));
    }
  } catch (error) {
    reportService.reportError(error);
    yield put(getCartError(error));
  }
}

function* setCouponSaga({ payload: coupon }: Action<string>) {
  try {
    yield put(calculateDiscount(coupon));
  } catch (error) {
    const {
      status,
      data: { resource_key },
    } = error.response;

    if (status === 404 || status === 400) {
      yield put(setCouponError(resource_key));
    }

    reportService.reportError(error);
  }
}

export function* getShoppingCartCouponsSaga({ payload: cartProviders }) {
  try {
    const { currency } = yield select(selectProductCountAndSum);
    const currentProviders = yield select(selectCartProviders);
    const providers = cartProviders || currentProviders;
    const needCutlery = yield select(selectNeedCutlery);
    const tipsPercent = yield select(selectTipsPercent);
    const needBags = yield select(selectNeedBags);

    const providersPickUp = yield select(selectPickUpTime);
    const paymentMethod = yield select(selectCurrentPaymentId);

    const preparedOrder: ICartOrder = prepareOrder({
      productsList: providers,
      currency_code: currency,
      paymentMethod,
      paymentMethodType: PaymentMethodType.CARD,
      providersPickUp,
      needCutlery,
      tipsPercent,
      needBags,
    });

    const res = yield call(() => shoppingCartService.calculateCoupons(preparedOrder.orders));

    return res.data;
  } catch (error) {
    reportService.reportError(error);
  }
}

function* setAllCartExtrasSaga() {
  try {
    const { currency } = yield select(selectProductCountAndSum);
    const providers = yield select(selectCartProviders);

    yield call(() => calculateCartSaga({ payload: { newProviders: providers, currency }, type: '' }));
  } catch (error) {
    reportService.reportError(error);
  }
}

function* changeCommentSaga({ payload: comment }: Action<string>) {
  try {
    const cart = yield select(({ cart }: IState) => cart);

    yield call(AsyncStorage.setItem, 'cart', JSON.stringify({ ...cart, comment }));
  } catch (err) {
    reportService.reportError(err);
  }
}

function* updatePickupSaga({ payload: { pickUpTime, providerId, pickUpDate, startPickUpTime } }: UpdatePickUpType) {
  const cartState = yield select(({ cart }: IState) => cart);

  const newCart = {
    ...cartState,
    providersPickUp: {
      ...cartState.providersPickUp,
      [providerId]: {
        pickUpTime,
        pickUpDate,
        startPickUpTime:
          startPickUpTime || (cartState?.providersPickUp && cartState?.providersPickUp[providerId]?.startPickUpTime),
      },
    },
  };

  yield call(() => AsyncStorage.setItem('cart', JSON.stringify(newCart)));
}

function* changeCartAmountSaga({ payload: { newProviders } }) {
  const cartState = yield select(({ cart }: IState) => cart);

  const totalSum = newProviders.products.reduce((acc: number, product: ICartProduct) => {
    return acc + getProductTotalSum(product.price, product?.count, product.defaultExtras);
  }, 0);

  const newCartState =
    totalSum === 0
      ? { ...cartState, paymentMethod: cartState.paymentMethod }
      : {
          ...cartState,
          providers: newProviders,
          totalSum,
        };

  yield call(() => AsyncStorage.setItem('cart', JSON.stringify(newCartState)));
}

function* changeReceiveTypeSaga({ payload: receiveType }: Action<ReceiveType>) {
  try {
    const isDelivery = receiveType === ReceiveType.delivery;

    const providerInfo = yield select((state: IState) => state.cart.providers);
    const { time_zone, working_hours, preparation_time, providerId } = providerInfo;

    const deliveryTime = providerInfo?.delivery_settings?.time || '00:00';

    const [hours, minutes] = deliveryTime?.split(':');
    const deliveryMinutes = Number(hours) ? Number(hours) * 60 + Number(minutes) : Number(minutes);

    const { pickUpDate, pickUpTime } = getDefaultPickupTime({
      time_zone,
      working_hours,
      preparation_time,
      additionalTime: isDelivery ? deliveryMinutes : 0,
    });

    yield put(
      updatePickUp({
        providerId,
        startPickUpTime: pickUpTime,
        pickUpDate: pickUpDate,
        pickUpTime: pickUpTime,
      }),
    );
  } catch (error) {
    reportService.reportError(error);
  }
}

function* setProviderReceiveTypeSaga({
  payload: { providerId, receiveType },
}: Action<{ providerId: number; receiveType: ReceiveType }>) {
  try {
    const provider = yield select(selectCartProviders);

    if (providerId === provider.providerId) {
      yield call(() => changeReceiveTypeSaga({ payload: receiveType, type: '' }));
    }
  } catch (error) {
    reportService.reportError(error);
  }
}

export function* cartSaga() {
  yield takeEvery(ACTIONS.ADD_TO_CART, addToCartSaga);
  yield takeEvery(ACTIONS.ADD_TO_CART_REORDER, addToCartSaga);
  yield takeEvery(ACTIONS.CALCULATE_CART, calculateCartSaga);
  yield takeEvery(ACTIONS.CALCULATE_DISCOUNT, calculateDiscountCartSaga);
  yield takeEvery(ACTIONS.CHANGE_TIPS_PERCENT, changeTipsPercentSaga);
  yield takeEvery(ACTIONS.CREATE_ORDER, createOrderSaga);
  yield takeEvery(ACTIONS.RESET_CART, resetCartSaga);
  yield takeEvery(ACTIONS.GET_CART, getCartSaga);
  yield takeEvery(ACTIONS.SET_COUPON, setCouponSaga);
  yield takeEvery(ACTIONS.UPDATE_CART, calculateCartSaga);
  yield takeEvery(ACTIONS.CHANGE_CART_PROVIDER, updateCartStateSaga);
  yield takeEvery(ACTIONS.SET_ALL_CART_EXTRAS, setAllCartExtrasSaga);
  yield takeEvery(ACTIONS.CHANGE_COMMENT, changeCommentSaga);
  yield* takeLatestWithRace(ACTIONS.CALCULATE_CURRENT_CART, calculateCurrentCartSaga, ACTIONS.RESET_CART);
  yield takeEvery(ACTIONS.UPDATE_PICKUP, updatePickupSaga);
  yield takeEvery(ACTIONS.CHANGE_CART_PRODUCT_AMOUNT, changeCartAmountSaga);
  yield takeEvery(ACTIONS.CHANGE_RECEIVE_TYPE, changeReceiveTypeSaga);
  yield takeEvery(ACTIONS.SET_PROVIDER_RECEIVE_TYPE, setProviderReceiveTypeSaga);
}
