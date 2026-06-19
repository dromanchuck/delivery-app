import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { View, Keyboard, Alert } from 'react-native';
import styled from 'styled-components';
import { useSelector, useDispatch } from 'react-redux';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTranslation } from 'react-i18next';
import Animated, { EasingNode } from 'react-native-reanimated';

import { Button, Icon, EIconsNames, Input, EButtonTheme, AuthContent, AuthHeading } from 'atoms';

import { isIOS } from 'services/PlatformService';
import { getGuestToken, sendResetEmail, IState, clearsendResetEmailStatus } from 'core';
import { getProfile } from 'core/selectors';
import { COLORS } from 'core/constants';
import { ScreenHeader } from 'molecules';
import { useKeyboardListener } from 'hooks/useKeyboardListener';

const validateEmail = (email: string) => {
  const reg = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  return reg.test(String(email).toLowerCase());
};

interface IProps {
  navigation: StackNavigationProp<{ TermsOfUse: undefined; Welcome: undefined; ResetEmailWarning: undefined }>;
  route: { params: IParams };
}

interface IParams {
  email: string;
}

export const ResetEmailForm = ({ navigation: { goBack, navigate }, route }: IProps) => {
  const { t } = useTranslation('passwordRestore');
  const dispatch = useDispatch();
  const buttonTranslateY = useMemo(() => new Animated.Value(0), []);

  const { email: currentEmail } = useSelector(getProfile);

  const [email, setEmail] = useState(route?.params?.email || currentEmail);

  const onChangeHandler = (text: string) => {
    setEmail(text.trim().toLowerCase());
  };
  const isValid = validateEmail(email);

  useEffect(() => {
    dispatch(getGuestToken());
  }, [dispatch]);

  const onSubmit = () => {
    dispatch(sendResetEmail(email));
    Keyboard.dismiss();
  };

  const { loading, success, error } = useSelector((state: IState) => state.sendResetEmail);

  useKeyboardListener(
    event => {
      const duration = event.duration || 100;

      Animated.timing(buttonTranslateY, {
        toValue: -event.endCoordinates.height - 30,
        duration,
        easing: EasingNode.linear,
      }).start();
    },
    event => {
      const duration = event.duration || 100;

      Animated.timing(buttonTranslateY, {
        toValue: 0,
        duration,
        easing: EasingNode.linear,
      }).start();
    },
  );

  useEffect(() => {
    if (success === true) {
      dispatch(clearsendResetEmailStatus());
      navigate('ResetEmailWarning');
    } else if (success === false) {
      if (error) {
        dispatch(clearsendResetEmailStatus());
        Alert.alert(t('This email is unknown'));
      }
    }
  }, [dispatch, error, success]);

  const goBackHandler = useCallback(() => {
    goBack();
  }, [goBack]);

  return (
    <>
      <Wrapper>
        <ScreenHeader onPress={goBackHandler}>
          <Icon name={EIconsNames.arrow} width={24} height={24} />
        </ScreenHeader>
        <AuthContent>
          <AuthHeading>{t('Forgot your password?')}</AuthHeading>
          <Input
            onChangeHandler={onChangeHandler}
            value={email}
            label={t('Email')}
            isValid={isValid}
            inputColor={COLORS.charcoal}
            withCheck={true}
            labelColor={COLORS.charcoalLight}
            activeLabelColor={COLORS.charcoalLight}
            borderColor={COLORS.charcoal}
            activeBorderColor={COLORS.charcoal}
          />
          <ButtonWrapper style={{ transform: [{ translateY: buttonTranslateY }] }}>
            <Button
              text={t('Get a new password')}
              onPress={onSubmit}
              theme={EButtonTheme.redLight}
              disabled={!isValid}
              loading={loading}
            />
          </ButtonWrapper>
        </AuthContent>
      </Wrapper>
    </>
  );
};

const Wrapper = styled(View)`
  position: relative;
  height: 100%;
`;

const ButtonWrapper = styled(Animated.View)`
  display: flex;
  align-self: center;
  bottom: ${isIOS ? '13%' : '9%'};
  position: absolute;
`;
