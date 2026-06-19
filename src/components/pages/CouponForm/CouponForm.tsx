import React, { useState, useEffect } from 'react';
import { View, Keyboard, Alert } from 'react-native';
import BottomSheet from 'reanimated-bottom-sheet';

import Animated, { EasingNode, useValue } from 'react-native-reanimated';

import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { heightPercentageToDP, widthPercentageToDP } from 'react-native-responsive-screen';

import { EButtonTheme, Button, Input } from 'atoms';
import { BottomSheetHeader } from 'molecules';
import { isIOS } from 'services/PlatformService';
import { validateName } from 'helpers';
import { COLORS } from 'core/constants';
import { useKeyboardListener } from 'hooks/useKeyboardListener';
import { useBottomSheet } from 'hooks';

interface IProps {
  data?: string;
  isOpened: boolean;
  couponError: string | null;
  addCoupon: (coupon: string) => void;
  onChangeText?: (text: string) => void;
  onClose: () => void;
}

export const CouponForm = ({ onClose, isOpened, addCoupon, couponError }: IProps) => {
  const { t } = useTranslation('coupons');
  const [coupon, setCoupon] = useState('');
  const buttonTranslateY = useValue(0);
  const { ref: refCoupon, callbackNode, background } = useBottomSheet();

  useEffect(() => {
    refCoupon.current?.snapTo(0);
  }, []);

  useEffect(() => {
    if (isOpened) {
      refCoupon.current?.snapTo(0);
    }

    if (!isOpened) {
      refCoupon.current?.snapTo(1);
    }
  });

  const onCloseHandler = () => {
    Keyboard.dismiss();
    onClose();
  };

  useKeyboardListener(
    event => {
      const duration = event.duration || 100;

      Animated.timing(buttonTranslateY, {
        toValue: isIOS ? -heightPercentageToDP(35) : -heightPercentageToDP(40),
        easing: EasingNode.linear,
        duration,
      }).start();
    },
    event => {
      const duration = event.duration || 100;

      Animated.timing(buttonTranslateY, {
        toValue: 0,
        easing: EasingNode.linear,
        duration,
      }).start();
    },
  );

  const onSubmitForm = () => {
    refCoupon.current?.snapTo(1);
    addCoupon(coupon);
  };

  const setCouponHandler = (name: string) => {
    setCoupon(name);
  };

  const invalidCoupon = ['PROMOTION_IS_INACTIVE', 'NOT_FOUND_COUPON'].find(
    errorMessage => errorMessage === couponError,
  );

  useEffect(() => {
    if (couponError) {
      Alert.alert(t(invalidCoupon ? 'INVALID_COUPON' : couponError));
      return;
    }
  }, [couponError]);

  const renderContent = () => {
    return (
      <Wrapper>
        <Content>
          <InputBox>
            <Input
              onChangeHandler={setCouponHandler}
              value={coupon}
              label={t('Coupon')}
              labelColor={COLORS.charcoalLight}
              inputColor={COLORS.charcoal}
              borderColor={COLORS.charcoal}
              isValid={validateName(coupon)}
              autoFocus={true}
              withCheck={true}
              activeLabelColor={COLORS.charcoalLight}
              activeBorderColor={COLORS.charcoal}
              inputStyle={{ fontSize: 18 }}
            />
          </InputBox>
        </Content>
        <ButtonWrapper style={{ transform: [{ translateY: buttonTranslateY }] }}>
          <Button
            text={t('Apply')}
            onPress={onSubmitForm}
            theme={EButtonTheme.redLight}
            width={83.5}
            disabled={coupon.length === 0}
          />
        </ButtonWrapper>
      </Wrapper>
    );
  };

  return (
    <>
      {background}
      <BottomSheet
        ref={refCoupon}
        callbackNode={callbackNode}
        snapPoints={[heightPercentageToDP(85), 0]}
        renderContent={renderContent}
        renderHeader={() => <BottomSheetHeader onPress={onCloseHandler} text={t('Coupon')} />}
        onCloseStart={onClose}
        initialSnap={1}
      />
    </>
  );
};

const Wrapper = styled(View)`
  background: ${COLORS.eggWhite};
  width: 100%;
  height: 100%;
`;

const ButtonWrapper = styled(Animated.View)`
  align-items: center;
  position: absolute;
  bottom: ${heightPercentageToDP(5)};
  width: 100%;
`;

const InputBox = styled(View)`
  margin-bottom: ${heightPercentageToDP(4)};
`;

const Content = styled(Animated.View)`
  width: ${widthPercentageToDP(91.5)};
  margin: 20px auto 0;
`;
