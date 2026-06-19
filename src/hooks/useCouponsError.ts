import { useEffect } from 'react';
import { Alert } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';

import { IState, resetError } from 'core';

export const useCouponsError = () => {
  const error: any = useSelector(({ coupons }: IState) => coupons.error);
  const { t } = useTranslation('paymentsMethods');
  const dispatch = useDispatch();

  useEffect(() => {
    if (error?.response?.data?.resource_key === 'COUPON_ATTACHED_TO_ANOTHER_USER') {
      Alert.alert(t('Warning'), t('Coupon is attached to another user'));

      dispatch(resetError());
      return;
    }

    if (
      error?.response?.data?.resource_key === 'NOT_FOUND_COUPON' ||
      error?.response?.data?.resource_key === 'COUPON_MUST_BE_ACTIVE' ||
      error?.response?.data?.resource_key === 'PROMOTION_COMPLETED'
    ) {
      Alert.alert(t('Warning'), t('This coupon code has unfortunately expired'));

      dispatch(resetError());
      return;
    }

    if (error?.response?.data?.resource_key === 'COUPON_ALREADY_ATTACHED_TO_USER') {
      Alert.alert(t('Information'), t('You have already used this coupon'));

      dispatch(resetError());
      return;
    }

    if (error?.response?.data?.resource_key === 'PROMOTION_FIRST_ORDER_ONLY') {
      Alert.alert(t('Warning'), t('Sorry, but this coupon code works only for the first order'));

      dispatch(resetError());
      return;
    }
  }, [error]);
};
