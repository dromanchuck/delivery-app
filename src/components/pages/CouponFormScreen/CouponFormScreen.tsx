import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { StackNavigationProp } from '@react-navigation/stack';

import { useOnceCallback } from 'hooks';
import { addCouponRequest, addCouponError } from 'core';
import { selectCouponInfo } from 'core/selectors/CartSelectors';
import { CouponForm } from '../CouponForm';

interface IProps {
  navigation: StackNavigationProp<{}>;
  route: any;
}

export const CouponFormScreen = ({
  navigation,
  route: {
    params: { needCalculate = false },
  },
}: IProps) => {
  const dispatch = useDispatch();

  const onCloseHandler = useOnceCallback(() => {
    navigation.goBack();
    dispatch(addCouponError(null));
  });

  const { couponError } = useSelector(selectCouponInfo);
  const addCouponHandler = (coupon: string) => dispatch(addCouponRequest({ coupon, needCalculate }));

  const submit = (coupon: string) => {
    addCouponHandler(coupon);
  };

  return <CouponForm onClose={onCloseHandler} isOpened={true} addCoupon={submit} couponError={couponError} />;
};
