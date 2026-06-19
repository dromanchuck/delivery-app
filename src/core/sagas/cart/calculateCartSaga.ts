import { call, select, put, all } from 'redux-saga/effects';
import { Action } from 'redux-actions';
import 'moment-timezone';
import AsyncStorage from '@react-native-community/async-storage';
import analytics from '@react-native-firebase/analytics';

import {
  selectProductCountAndSum,
  selectCurrentPaymentId,
  selectPickUpTime,
  selectNeedCutlery,
  selectTipsPercent,
  selectNeedBags,
  selectCartProviders,
} from 'selectors';

import {
  ICartProviderList,
  updateTotalSum,
  updateTotalSumError,
  PaymentMethodType,
  ICart,
  ICartPickUp,
} from 'core/reducers';

import { shoppingCartService } from 'services/ShoppingCartService';

import { reportService } from 'services/ReportService';
import { IState, IOrderItem } from 'core/types';
import { hapticFeedbackService } from 'services/HapticFeedbackService';

import { prepareOrder, ICartOrder } from '../../helpers';
import { getShoppingCartCouponsSaga } from './cartSaga';

const checkIsAllProductHasZeroCount = (newProviders: ICartProviderList) => {
  const { products } = newProviders;
  const isZeroCount = products.every(product => product.count === 0);

  return isZeroCount;
};

export function* calculateCartSaga({
  payload: {
    newProviders,
    providerId,
    shouldIncrementDisable = true,
    currency,
    selectedCoupon,
    tipsPercent,
    withHaptic = false,
  },
}: Action<{
  newProviders: ICartProviderList;
  providerId?: number;
  shouldIncrementDisable?: boolean;
  isShowMessage?: boolean;
  currency?: string;
  selectedCoupon?: number;
  tipsPercent?: number;
  withHaptic?: boolean;
}>) {
  try {
    const params = {
      COUPON: 1,
      CURRENCY: currency,
      TAX: 0.1,
      VALUE: 1,
    };

    yield analytics().logEvent('purchase', params);

    const { couponId: currentCoupon } = yield select(selectProductCountAndSum);
    const couponId = selectedCoupon || currentCoupon;
    const providersPickUp: ICartPickUp = yield select(selectPickUpTime);
    const paymentMethod: string | undefined = yield select(selectCurrentPaymentId);
    const needCutlery: boolean = yield select(selectNeedCutlery);
    const tips: number = yield select(selectTipsPercent);
    const needBags: boolean = yield select(selectNeedBags);

    const preparedOrder: ICartOrder = prepareOrder({
      productsList: newProviders,
      currency_code: currency,
      paymentMethod,
      paymentMethodType: PaymentMethodType.CARD,
      couponId,
      providersPickUp,
      needCutlery,
      tipsPercent: tipsPercent || tips,
      needBags,
    });

    const isAllProductsHasZeroCount = checkIsAllProductHasZeroCount(newProviders);

    if (isAllProductsHasZeroCount) {
      const providers = { ...newProviders, totalSum: 0, includedVat: 0 };
      yield put(updateTotalSum({ providers, totalSum: 0, includedVat: 0, grossSum: 0 }));

      const cart: ICart = yield select((state: IState) => state.cart);
      yield call(AsyncStorage.setItem, 'cart', JSON.stringify(cart));

      return;
    }

    const [
      {
        data: { total_amount, vat_amount, order_views, discount_amount, gross_amount, tips_amount },
      },
      coupons,
    ] = yield all([
      call(() => shoppingCartService.calculateShoppingCart(preparedOrder)),
      call(() => getShoppingCartCouponsSaga({ payload: newProviders })),
    ]);

    const providersWithSums = order_views.reduce(
      (
        acc: ICartProviderList,
        curr: { total_amount: number; vat_amount: number; provider_id: number; price: number; order_items: any },
      ) => {
        const { total_amount, vat_amount, order_items } = curr;

        return {
          ...acc,
          totalSum: total_amount,
          includedVat: vat_amount,
          products: acc.products?.map(product => {
            const selectedProduct = order_items.find((item: IOrderItem) => item.product_id === product.productId);

            return { ...product, price: selectedProduct.price };
          }),
        };
      },
      newProviders,
    );

    yield put(
      updateTotalSum({
        providers: providersWithSums,
        totalSum: total_amount,
        includedVat: vat_amount,
        discountAmount: discount_amount,
        currency,
        grossSum: gross_amount,
        tipsAmount: tips_amount,
        coupons,
      }),
    );

    if (withHaptic) {
      hapticFeedbackService.notificationSuccess();
    }

    const cart: ICart = yield select((state: IState) => state.cart);

    yield call(AsyncStorage.setItem, 'cart', JSON.stringify(cart));
  } catch (error: any) {
    reportService.reportError(error);

    const isError: Error | null = yield select(({ cart: { error } }: IState) => error);

    if (!isError && error?.response?.data) {
      yield put(
        updateTotalSumError({
          error: error?.response?.data,
          providers: newProviders,
          providerId,
          shouldIncrementDisable,
          currency,
        }),
      );
    }
  }
}

export function* calculateDiscountCartSaga({ payload: couponId }: Action<number>) {
  try {
    const { currency } = yield select(selectProductCountAndSum);
    const providers: ICartProviderList = yield select(selectCartProviders);

    yield call(() =>
      calculateCartSaga({ payload: { newProviders: providers, currency, selectedCoupon: couponId }, type: '' }),
    );
  } catch (error) {
    reportService.reportError(error);
  }
}

export function* calculateCurrentCartSaga() {
  try {
    const { currency } = yield select(selectProductCountAndSum);
    const providers: ICartProviderList = yield select(selectCartProviders);

    yield call(() =>
      calculateCartSaga({ payload: { newProviders: providers, currency, withHaptic: false }, type: '' }),
    );
  } catch (error) {
    reportService.reportError(error);
  }
}

export function* changeTipsPercentSaga({ payload: tipsPercent }: Action<number>) {
  try {
    const { currency } = yield select(selectProductCountAndSum);
    const providers: ICartProviderList = yield select(selectCartProviders);

    yield call(() =>
      calculateCartSaga({
        payload: { newProviders: providers, currency, tipsPercent, providerId: providers.providerId },
        type: '',
      }),
    );
  } catch (error) {
    reportService.reportError(error);
  }
}
