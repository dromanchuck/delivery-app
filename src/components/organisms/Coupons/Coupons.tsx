import React, { useCallback, forwardRef } from 'react';
import { useSelector } from 'react-redux';

import { useTranslation } from 'react-i18next';

import { CartBottomSheet } from 'molecules/CartBottomSheet';
import { CouponsContent } from './CouponsContent';
import { selectCartCoupons } from 'core/selectors/CartSelectors';

interface IProps {
  navigation: any;
}

export const CARD_HEIGHT = 150;

export const Coupons = forwardRef(({ navigation }: IProps, ref) => {
  const coupons = useSelector(selectCartCoupons);

  const length = coupons?.length;
  const { t } = useTranslation('paymentsMethods');

  const addNewCoupon = useCallback(() => {
    ref?.current?.hide();
    requestAnimationFrame(() => navigation.navigate('CouponForm', { needCalculate: true }));
  }, [navigation, ref]);

  const onCloseHandler = useCallback(() => {
    ref?.current?.hide();
  }, [ref]);

  return coupons.length ? (
    <CartBottomSheet
      ref={ref}
      cardHeight={CARD_HEIGHT}
      length={length}
      onClose={onCloseHandler}
      title={t('Coupons')}
      addNewItem={addNewCoupon}
      buttonText={t('Add new')}>
      <CouponsContent coupons={coupons} onClose={onCloseHandler} />
    </CartBottomSheet>
  ) : null;
});
