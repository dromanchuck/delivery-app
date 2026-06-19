import React, { useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Portal } from 'react-native-paper';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/core';

import { CartField } from 'molecules';
import { EIconsNames, FadeTransition } from 'atoms';
import { Coupons } from 'organisms';

import { getCouponText } from 'helpers/coupons';
import { isIOS } from 'services/PlatformService';
import { COLORS } from 'core/constants';
import { selectCartCoupon, selectIsCalculate, selectCartCoupons } from 'core/selectors';

import { AvailableLabel } from './AvailableLabel';

const cartFieldStyle = { backgroundColor: isIOS ? COLORS.eggWhite : undefined };

const iconSize = {
  width: 24,
  height: 24,
};

export const CouponsField = () => {
  const { t } = useTranslation('cart');
  const { t: tCoupons } = useTranslation('paymentsMethods');
  const navigation = useNavigation();
  const coupon = useSelector(selectCartCoupon);
  const isCalculate = useSelector(selectIsCalculate);
  const coupons = useSelector(selectCartCoupons);
  const hasCoupons = coupons.length !== 0;
  const counponsRef = useRef(null);

  const onCouponsPress = useCallback(() => {
    if (!hasCoupons) {
      navigation.navigate('CouponForm', { needCalculate: true });

      return;
    }

    counponsRef?.current?.show();
  }, [hasCoupons, counponsRef]);

  return (
    <>
      <CartField
        onPress={onCouponsPress}
        iconName={EIconsNames.coupon}
        style={cartFieldStyle}
        iconSize={iconSize}
        title={coupon ? coupon.name : t('Coupon')}
        subtitle={
          coupon ? getCouponText(coupon.type, coupon.amount, coupon.currency_code, tCoupons) : t('Got a coupon code?')
        }
        rightChild={
          hasCoupons && !coupon && !isCalculate ? (
            <FadeTransition>
              <AvailableLabel />
            </FadeTransition>
          ) : undefined
        }
        hideDivider={true}
      />
      <Portal>
        <Coupons ref={counponsRef} navigation={navigation} />
      </Portal>
    </>
  );
};
