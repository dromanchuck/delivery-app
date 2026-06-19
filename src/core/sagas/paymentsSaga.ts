import { takeEvery, put, select, call, takeLatest } from 'redux-saga/effects';
import { Action } from 'redux-actions';
import stripe from 'tipsi-stripe';

import { getProfile } from 'selectors';
import { ACTIONS } from '../constants';

import {
  getUserCardsSuccess,
  setDefaultPaymentMethod,
  setCartPaymentMethod,
  PaymentMethodType,
  setDefaultPaymentMethodType,
} from '../reducers';

import { IState } from 'core/types';

import {
  setDefaultPaymentMethodError,
  NativeMethods,
  getUserCardsError,
  getUserCardsRequest,
  deleteCardError,
  setDefaultPaymentMethodSuccess,
} from 'core/reducers/PaymentsReducer';

import { reportService } from 'services/ReportService';
import { paymentService } from 'services/PaymentService';
import { isAndroid, isIOS } from 'services/PlatformService';
import { toPaymentMethodType } from 'core/helpers';
import { PaymentType } from 'core/reducers/CartReducer';

interface ICardResponse {
  brand: string;
  id: string;
  last_four: number;
  fingerprint: string;
  payment_method_id: string;
}

export function* getUserCardsSaga() {
  const stripeId = yield select(({ auth: { stripeId } }: IState) => stripeId);

  if (stripeId) {
    yield put(getUserCardsRequest());
    yield getCardsSaga();
  }
}

function getDefaultPaymentMethod(
  defaultPaymentMethodType: PaymentMethodType,
  nativePaymentEnabled: boolean,
  paymentMethodId: string,
) {
  const isNativeMethod =
    (defaultPaymentMethodType === PaymentMethodType.APPLE_PAY ||
      defaultPaymentMethodType === PaymentMethodType.GOOGLE_PAY) &&
    nativePaymentEnabled;

  if (isNativeMethod && isIOS) {
    return NativeMethods.ApplePay;
  }

  if (isNativeMethod && isAndroid) {
    return NativeMethods.GooglePay;
  }

  if (defaultPaymentMethodType === PaymentMethodType.NONE && nativePaymentEnabled) {
    return isIOS ? NativeMethods.ApplePay : NativeMethods.GooglePay;
  }

  if (paymentMethodId) {
    return paymentMethodId;
  }

  return PaymentType.PAYPAL;
}

function* getCardsSaga() {
  try {
    const res = yield call(() => paymentService.getCards());
    const defaultCard = res?.data.find(card => card.is_default);
    const canMakeNativePayPayments = yield stripe.canMakeNativePayPayments();

    const deviceSupportsNativePay = yield stripe.deviceSupportsNativePay();
    const nativePaymentEnabled = canMakeNativePayPayments && deviceSupportsNativePay;
    // const nativePaymentEnabled = false;
    const { default_payment_method_type } = yield select(getProfile);

    const defaultPaymentMethod = getDefaultPaymentMethod(
      default_payment_method_type,
      nativePaymentEnabled,
      defaultCard?.payment_method_id,
    );

    yield put(
      getUserCardsSuccess({
        cards: res?.data?.map(({ brand, last_four, fingerprint, payment_method_id }: ICardResponse) => ({
          brand,
          lastFour: last_four,
          id: payment_method_id,
          fingerprint,
        })),
        defaultPayment: defaultPaymentMethod,
        nativeMethod: nativePaymentEnabled ? (isIOS ? NativeMethods.ApplePay : NativeMethods.GooglePay) : null,
      }),
    );

    yield put(
      setCartPaymentMethod({
        paymentId: defaultPaymentMethod,
        type: defaultPaymentMethod === PaymentType.PAYPAL ? PaymentType.PAYPAL : PaymentType.STRIPE,
      }),
    );
  } catch (error) {
    reportService.reportError(error);
    yield put(getUserCardsError(error?.response?.data));
  }
}

function* deleteCardSaga({ payload: cardId }: Action<string>) {
  try {
    const defaultCardId = yield select(({ payments: { defaultPayment } }: IState) => defaultPayment);
    const cards = yield select(({ payments: { cards } }: IState) => cards);
    const newCards = cards.filter(card => card.id !== cardId);
    const nativeMethod: NativeMethods = yield select(({ payments: { nativeMethod } }: IState) => nativeMethod);

    yield call(() => paymentService.removeCard(cardId));
    yield getCardsSaga();

    if (defaultCardId === cardId && newCards.length !== 0) {
      const [firstCard, secondCard] = cards;

      if (firstCard.id !== cardId) {
        yield put(setDefaultPaymentMethod(firstCard.id));
        return;
      }

      if (firstCard.id === cardId) {
        yield put(setDefaultPaymentMethod(secondCard.id));
        return;
      }
    }

    if (newCards.length === 0 && nativeMethod) {
      yield put(setDefaultPaymentMethodType(toPaymentMethodType[nativeMethod]));
      return;
    }
  } catch (e) {
    reportService.reportError(e);
    yield put(deleteCardError(e?.response?.data));
  }
}

function* setDefaultCardSaga({ payload: cardId }: Action<string>) {
  try {
    yield put(setDefaultPaymentMethodSuccess(cardId));
    yield call(() => paymentService.setDefaultPaymentMethod(cardId));
    yield put(setDefaultPaymentMethodType(PaymentMethodType.CARD));
    yield put(setCartPaymentMethod({ paymentId: cardId, type: PaymentType.STRIPE }));
    yield put(setDefaultPaymentMethodSuccess(cardId));
  } catch (e: any) {
    reportService.reportError(e);
    yield put(setDefaultPaymentMethodError(e?.response?.data));
  }
}

function* refreshCardsSaga() {
  try {
    yield getCardsSaga();
  } catch (e) {
    reportService.reportError(e);
    yield put(getUserCardsError(e?.response?.data));
  }
}

export function* paymentsSaga() {
  yield takeEvery([ACTIONS.GET_USER_CARDS], getUserCardsSaga);
  yield takeEvery(ACTIONS.DELETE_CARD, deleteCardSaga);
  yield takeLatest(ACTIONS.SET_DEFAULT_PAYMENT_METHOD, setDefaultCardSaga);
  yield takeEvery(ACTIONS.REFRESH_CARDS, refreshCardsSaga);
}
