import { call, select, put, all, take, delay } from 'redux-saga/effects';
import { Action } from 'redux-actions';
import 'moment-timezone';
import stripe from 'tipsi-stripe';
import Config from 'react-native-config';

import {
  GooglePay,
  AllowedCardNetworkType,
  AllowedCardAuthMethodsType,
  tokenizationSpecificationType,
} from 'react-native-google-pay';

import i18next from 'i18next';
import analytics from '@react-native-firebase/analytics';

import {
  selectProductCountAndSum,
  selectCurrentPaymentId,
  selectPickUpTime,
  selectNeedCutlery,
  selectTipsPercent,
  selectCartComment,
  selectDefaultAddress,
} from 'selectors';

import {
  ICartProviderList,
  createOrderSuccess,
  createOrderError,
  PaymentMethodType,
  NativeMethods,
  resetCart,
} from 'core/reducers';

import { prepareOrder, ICartOrder } from '../../helpers';
import { shoppingCartService } from 'services/ShoppingCartService';
import { navigate } from 'services/NavigationService';
import { reportService } from 'services/ReportService';
import { stripeService } from 'services/StripeService';
import { isIOS, isAndroid } from 'services/PlatformService';
import { paymentService } from 'services/PaymentService';
import { ordersService } from 'services/OrdersService';
import { getOrdersSaga, getOrderStatusSaga } from '../ordersSaga';
import { hapticFeedbackService } from 'services/HapticFeedbackService';

import {
  selectAddress,
  selectAmountOfGuests,
  selectCartCoupon,
  selectCartReceiveType,
  selectNeedBags,
  selectPaymentType,
  selectSaveAddress,
} from 'core/selectors/CartSelectors';

import { ReceiveType } from 'core/types';
import { PaymentType } from 'core/reducers';
import { SCREENS } from 'navigation';
import { ACTIONS } from 'core';

import { getAddressesSaga } from '../authSaga';

async function getPaymentMethod(
  paymentMethod: string,
  currency: string,
  cartProviders: ICartProviderList,
  totalSum: number,
  tipsAmount: number,
  paymentType: PaymentType,
) {
  try {
    if (paymentType === PaymentType.PAYPAL) {
      return {
        paymentMethodId: 'paypal',
        paymentMethodType: PaymentMethodType.NONE,
        paymentType: PaymentType.PAYPAL,
      };
    }

    if (paymentMethod === NativeMethods.ApplePay || paymentMethod === NativeMethods.GooglePay) {
      const { totalSum: currentTotalPrice, providerName, country } = cartProviders;
      if (currentTotalPrice === 0) {
        return {};
      }

      const item = {
        label: providerName,
        amount: currentTotalPrice.toFixed(2),
        currency_code: currency,
        unit_price: currentTotalPrice.toFixed(2),
        total_price: totalSum.toFixed(2),
        description: providerName,
        quantity: '1',
      };

      const tips = {
        label: i18next.language === 'en' ? 'Tips' : 'Trinkgeld',
        amount: tipsAmount.toFixed(2),
        currency_code: currency,
        unit_price: tipsAmount.toFixed(2),
        total_price: tipsAmount.toFixed(2),
        description: 'Tips',
        quantity: '1',
      };

      const items = tipsAmount ? [tips, item] : [item];

      if (isIOS) {
        const res = await stripe.paymentRequestWithNativePay(
          { currencyCode: currency, total_price: String(totalSum), currency_code: currency, line_items: items },
          items,
        );

        if (res) {
          const pmToken = await stripeService.createPaymentMethodWithToken(res.tokenId);
          const verifiedPmData = await paymentService.saveCard(pmToken.data.id, false, PaymentMethodType.APPLE_PAY);

          return {
            paymentMethodId: verifiedPmData.data.payment_method_id,
            paymentMethodType: PaymentMethodType.APPLE_PAY,
            paymentType: PaymentType.STRIPE,
          };
        }
      }

      if (isAndroid) {
        const allowedCardNetworks: AllowedCardNetworkType[] = ['AMEX', 'DISCOVER', 'JCB', 'MASTERCARD', 'VISA'];
        const allowedCardAuthMethods: AllowedCardAuthMethodsType[] = ['PAN_ONLY', 'CRYPTOGRAM_3DS'];

        const requestData = {
          cardPaymentMethod: {
            tokenizationSpecification: {
              type: 'PAYMENT_GATEWAY' as tokenizationSpecificationType,
              gateway: 'stripe',
              gatewayMerchantId: '',
              stripe: {
                publishableKey: Config.STRIPE_CREDENTIALS,
                version: '2018-11-08',
              },
            },
            allowedCardNetworks,
            allowedCardAuthMethods,
          },
          transaction: {
            totalPrice: totalSum.toFixed(2),
            totalPriceStatus: 'FINAL',
            currencyCode: currency,
            countryCode: country || 'DE',
          },
          merchantName: providerName,
        };

        GooglePay.setEnvironment(
          Config.ANDROID_PAY_MODE === 'test' ? GooglePay.ENVIRONMENT_TEST : GooglePay.ENVIRONMENT_PRODUCTION,
        );

        const isReady = await GooglePay.isReadyToPay(allowedCardNetworks, allowedCardAuthMethods);

        if (isReady) {
          const res = await GooglePay.requestPayment(requestData);
          const tokenObj = await JSON.parse(res);

          if (res) {
            const pmToken = await stripeService.createPaymentMethodWithToken(tokenObj.id);
            if (pmToken) {
              return {
                paymentMethodId: pmToken.data.id,
                paymentMethodType: PaymentMethodType.GOOGLE_PAY,
                paymentType: PaymentType.STRIPE,
              };
            }
          }
        }
      }
    }

    return {
      paymentMethodId: paymentMethod || undefined,
      paymentMethodType: paymentMethod ? PaymentMethodType.CARD : undefined,
      paymentType: PaymentType.STRIPE,
    };
  } catch (error) {
    reportService.reportError(error);
    stripe.cancelNativePayRequest();
  }
}

let tempOrderId: number | null = null;

export function* createOrderSaga({ payload: cartProviders }: Action<ICartProviderList>) {
  try {
    const { currency, totalSum, tipsAmount } = yield select(selectProductCountAndSum);
    const coupon = yield select(selectCartCoupon);

    const couponId = coupon?.id;

    const paymentMethod = yield select(selectCurrentPaymentId);
    const providersPickUp = yield select(selectPickUpTime);
    const needCutlery = yield select(selectNeedCutlery);
    const tipsPercent = yield select(selectTipsPercent);
    const comment = yield select(selectCartComment);
    const receivetype = yield select(selectCartReceiveType);
    const isDelivery = receivetype === ReceiveType.delivery;
    const cartAddress = yield select(selectAddress);
    const needBags = yield select(selectNeedBags);
    const saveAddress = yield select(selectSaveAddress);
    const defaultAddress = yield select(selectDefaultAddress);
    const amountOfGuests = yield select(selectAmountOfGuests);
    const paymentProviderType = yield select(selectPaymentType);
    const isDineIn = receivetype === ReceiveType.dineIn;

    const address = cartAddress?.address1 ? cartAddress : defaultAddress;

    const { paymentMethodId: currentPaymentMethod, paymentMethodType, paymentType } = yield getPaymentMethod(
      paymentMethod,
      currency,
      cartProviders,
      totalSum,
      tipsAmount,
      paymentProviderType,
    );

    const currentPreparedOrder: ICartOrder = prepareOrder({
      productsList: cartProviders,
      currency_code: currency,
      paymentMethod: currentPaymentMethod,
      paymentMethodType,
      couponId,
      providersPickUp,
      needCutlery,
      tipsPercent,
      comment,
      address: isDelivery ? address : undefined,
      needBags,
      saveAddress: isDelivery ? saveAddress : undefined,
      amountOfGuests: isDineIn ? amountOfGuests : undefined,
      isDineIn,
      paymentType,
    });

    const {
      data: { order_views, total_amount, vat_amount, currency_code },
    } = yield call(() => shoppingCartService.createShoppingCart(currentPreparedOrder));

    const { id } = order_views[0];

    tempOrderId = id;

    const stripe_client_secret = order_views[0]?.stripe_payment?.stripe_client_secret;
    const paypal_order_id = order_views[0]?.paypal_payment?.paypal_order_id;

    if (stripe_client_secret) {
      yield stripe.confirmPaymentIntent({ clientSecret: stripe_client_secret });

      if ((paymentMethod === NativeMethods.ApplePay || paymentMethod === NativeMethods.GooglePay) && totalSum) {
        stripe.completeNativePayRequest();
      }
    }

    if (paypal_order_id) {
      yield call(() => makePayPalPaymentSaga(paypal_order_id));
    }

    yield put(createOrderSuccess());

    const response = yield call(() => ordersService.getOrdersWithFilters());
    const { content } = response?.data;

    hapticFeedbackService.notificationSuccess();

    const params = {
      COUPON_ID: couponId,
      COUPON_CODE: coupon?.name,
      CURRENCY: currency_code,
      TAX: vat_amount,
      VALUE: total_amount,
    };

    yield analytics().logEvent('purchase', params);
    yield delay(1500);

    if (content.length === 1) {
      yield navigate('OrderStatus', { ...content[0], isClose: true });
      yield put(resetCart());
    }

    if (content.length > 1) {
      yield navigate('OrderHistory', { fromCart: true });
      yield put(resetCart());
    }

    yield all([call(getOrderStatusSaga), call(() => getOrdersSaga({ payload: { page: 0, pageInState: 0 } }))]);
  } catch (error: any) {
    reportService.reportError(error);

    yield stripe.cancelNativePayRequest();
    yield stripe.completeNativePayRequest();

    if (error.message.includes('is closed at chosen pickup time, please change pickup time')) {
      yield put(createOrderError({ message: error.message }));
      return;
    }

    if (error.message.includes('Shop is offline')) {
      yield put(createOrderError({ message: error.message }));
      return;
    }

    if (error?.response?.data?.message.includes('at chosen pickup time.')) {
      yield put(createOrderError(error.response.data));
      return;
    }

    if (error?.response?.data?.message.includes('extra')) {
      yield put(createOrderError(error.response.data));
      return;
    }

    if (error?.code === 'authenticationFailed' && tempOrderId) {
      yield call(() => ordersService.cancelOrder(tempOrderId));
    }

    if (error?.message === 'authenticate_paypal' && tempOrderId) {
      yield call(() => ordersService.cancelOrder(tempOrderId));
    }

    if (error?.response?.data?.resource_key === 'INVENTORY_TRACKING_PRODUCT_NOT_AVAILABLE') {
      yield put(createOrderError(error.response.data));
      return;
    }

    if (error?.response?.data?.resource_key === 'NOT_FOUND_PRODUCT') {
      yield put(createOrderError(error.response.data));
      return;
    }

    yield put(createOrderError({ message: error.message }));
  } finally {
    yield call(() => getAddressesSaga());
  }
}

function* makePayPalPaymentSaga(orderId: string) {
  navigate(SCREENS.PayPalAcceptPayment, { id: orderId });

  const { payload: isOrderAccepted } = yield take(ACTIONS.ACCEPT_PAYPAL_PAYMENT);

  if (!isOrderAccepted) {
    throw new Error('authenticate_paypal');
  }
}
