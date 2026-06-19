import { call, select, put } from 'redux-saga/effects';
import { Action } from 'redux-actions';
import { equals } from 'ramda';
import { showMessage } from 'react-native-messages';
import { Alert } from 'react-native';
import i18next from 'i18next';

import { updateTotalSum, IAddedProduct, addToCartError, updatePickUp, IExtraGroup } from 'core/reducers';
import { providersService } from 'services/ProvidersService';
import { reportService } from 'services/ReportService';
import { IState, ReceiveType, TypesOfMessages } from 'core/types';
import { prepareProvider } from 'core/helpers';
import { ACTIONS } from 'core/constants';
import { getDefaultPickupTime } from 'helpers/cart';
import { store } from 'core/store';
import { selectCartProviders } from 'core/selectors';
import { flashMessageService } from 'services/FlashMessageService';

export function* addToCartCommonSaga(payload: IAddedProduct) {
  try {
    const {
      currency,
      preparation_time,
      time_zone,
      provider_name: providerName,
      working_hours,
      max_order_amount,
      providerId,
      productId: currentProductId,
      ...providerRest
    } = payload;

    const providerInfo = prepareProvider({
      ...providerRest,
      working_hours,
      max_order_amount,
      preparation_time,
      time_zone,
      currency,
    });

    const cartProducts = yield select(selectCartProviders);
    const deliveryTime = providerInfo?.delivery_settings?.time || '00:00';
    const isDelivery = providerInfo.receiveType === ReceiveType.delivery;

    const [hours, minutes] = deliveryTime?.split(':');
    const deliveryMinutes = Number(hours) ? Number(hours) * 60 + Number(minutes) : Number(minutes);

    const { pickUpDate, pickUpTime } = getDefaultPickupTime({
      time_zone,
      working_hours,
      preparation_time,
      additionalTime: isDelivery ? deliveryMinutes : 0,
    });

    const newProviders = {
      ...cartProducts,
      preparation_time,
      providerName,
      providerId,
      ...providerInfo,
    };

    yield put(
      updatePickUp({
        providerId,
        startPickUpTime: pickUpTime,
        pickUpDate: pickUpDate,
        pickUpTime: pickUpTime,
        providers: newProviders,
      }),
    );
  } catch (error) {
    reportService.reportError(error);
  }
}

export function* updateCartStateSaga({
  payload,
}: Action<
  IAddedProduct & {
    defaultExtras: IExtraGroup[];
    totalSum: number;
    includedVat: number;
    receiveType: ReceiveType;
  }
>) {
  try {
    const {
      providerId,
      providerName,
      productId: currentProductId,
      providerTotalSum,
      currency,
      productTotalSum,
      isShowMessage = true,
      defaultExtras,
      includedVat,
      receiveType,
    } = payload;

    const cartProvider = yield select(selectCartProviders);

    const isAddedProduct = Boolean(
      cartProvider?.products?.find(
        ({ productId, extras }) => productId === currentProductId && equals(defaultExtras, extras),
      ),
    );

    const haveProducts = Boolean(cartProvider && cartProvider.products && providerId === cartProvider.providerId);

    const newProviders = {
      ...cartProvider,
      providerName,
      totalSum: providerTotalSum,
      includedVat: 0,
      products: isAddedProduct
        ? cartProvider.products?.map(product =>
            product.productId === currentProductId && equals(product.defaultExtras, defaultExtras)
              ? { ...product, count: product.count + payload.count }
              : product,
          )
        : haveProducts
        ? [...cartProvider.products, payload]
        : [payload],
    };

    const providerTotalSumValue = providerTotalSum ? providerTotalSum : productTotalSum;

    yield put(
      updateTotalSum({
        providers: newProviders,
        totalSum: providerTotalSumValue,
        grossSum: providerTotalSumValue,
        includedVat: includedVat || 0,
        currency,
        receiveType,
      }),
    );

    if (isShowMessage) {
      flashMessageService.showSuccessMessage({ text: 'Added to shopping cart' });
    }

    const {
      data: { preparation_time, max_order_amount, working_hours, time_zone, ...restProvider },
    } = yield call(() => providersService.getProviderById(providerId));

    yield call(() =>
      addToCartCommonSaga({
        ...restProvider,
        ...payload,
        totalSum: providerTotalSumValue,
        grossSum: providerTotalSumValue,
        preparation_time,
        max_order_amount,
        working_hours,
        time_zone,
        provider_name: providerName,
        extras: defaultExtras,
        has_delivery: restProvider.has_delivery,
        has_dine_in: restProvider?.dine_in_settings?.is_enabled || false,
      }),
    );
  } catch (error) {
    reportService.reportError(error);
  }
}

export function* addToCartSaga({
  payload: { providerId, providerName, extras, receiveType: currentRecieveType },
  payload,
}: Action<IAddedProduct>) {
  try {
    const totalSum = yield select(({ cart }: IState) => cart.totalSum);
    const includedVat = yield select(({ cart }: IState) => cart.includedVat);

    const defaulReceiveType = yield select(
      ({ products }: IState) => products?.provider?.receiveType || ReceiveType.pickUp,
    );

    const receiveType = currentRecieveType || defaulReceiveType;

    const defaultExtras =
      extras?.filter(group => {
        const newExtras = group.extras.filter(extra => (typeof extra?.count === 'number' ? extra?.count !== 0 : true));

        return Boolean(newExtras.length);
      }) || [];

    const cartProviders = yield select(selectCartProviders);

    if (cartProviders?.providerId && cartProviders?.providerId !== providerId && cartProviders.products.length) {
      const cartProviderName = cartProviders?.providerName;

      Alert.alert(
        i18next.language === 'en' ? 'Warning' : 'Warnung',
        i18next.language === 'en'
          ? `Products from ${cartProviderName} will be removed from your shopping cart. Do you want to continue with ${providerName}?`
          : `Produkte von ${cartProviderName} werden aus deinem Warenkorb gelöscht. Möchtest du mit ${providerName} fortfahren?`,
        [
          { text: i18next.language === 'en' ? 'Cancel' : 'Abbrechen', onPress: () => {} },
          {
            text: i18next.language === 'en' ? 'Continue' : 'Fortfahren',
            onPress: () => {
              store.dispatch({
                type: ACTIONS.CHANGE_CART_PROVIDER,
                payload: { ...payload, providerId, defaultExtras, includedVat: 0, totalSum: 0, receiveType },
              });
            },
          },
        ],
      );

      return;
    }

    yield call(() =>
      updateCartStateSaga({
        payload: { ...payload, providerId, defaultExtras, includedVat, totalSum, receiveType },
        type: '',
      }),
    );
  } catch (error) {
    reportService.reportError(error);
    yield put(addToCartError(error));
  }
}
