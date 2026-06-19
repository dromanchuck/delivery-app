import { takeEvery, call, put } from 'redux-saga/effects';
import { Action } from 'redux-actions';
import { Alert } from 'react-native';
import i18next from 'i18next';

import { ACTIONS } from 'core/constants';
import { couponService } from 'services/CouponService';
import { addCouponError, getCouponsSuccess } from 'core/reducers';
import { reportService } from 'services/ReportService';

import { getShoppingCartCouponsSaga } from './cart/cartSaga';
import { setCoupon } from 'core/reducers/CartReducer';

function* getCouponsSaga() {
  try {
    const res = yield call(() => couponService.getCoupons());

    yield put(getCouponsSuccess(res?.data?.content));
  } catch (error) {
    reportService.reportError(error);
  }
}

function* addCouponSaga({
  payload: { coupon, needCalculate = false },
}: Action<{ coupon: string; needCalculate?: boolean }>) {
  try {
    yield call(() => couponService.setAttachCoupon(coupon));

    if (needCalculate) {
      const res = yield call(() => getShoppingCartCouponsSaga({ type: '' }));
      const currentCoupon = res.data.find((couponRes) => couponRes.name === coupon);

      if (!Boolean(currentCoupon)) {
        Alert.alert(
          i18next.language === 'en' ? 'Warning' : 'Warnung',
          i18next.language === 'en'
            ? 'Your shopping cart doesn’t meet the requirements for this coupon. The coupon has been added to your account.'
            : 'Dein Warenkorb erfüllt nicht die Bedingungen des Coupons. Er wurde aber nun zu deinem Account hinzugefügt.',
        );

        return;
      }

      yield put(setCoupon(currentCoupon.id));

      return;
    }

    yield call(getCouponsSaga);
  } catch (error) {
    yield put(addCouponError(error));
    reportService.reportError(error);
  }
}

export function* couponsSaga() {
  yield takeEvery([ACTIONS.GET_COUPONS_REQUEST, ACTIONS.GET_USER_CARDS_REQUEST], getCouponsSaga);
  yield takeEvery(ACTIONS.ADD_COUPON_REQUEST, addCouponSaga);
}
