import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { Alert, StatusBar } from 'react-native';
import { useDispatch } from 'react-redux';
import styled from 'styled-components';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTranslation } from 'react-i18next';
import Animated, { EasingNode } from 'react-native-reanimated';

import { Button, Icon, EIconsNames, Input, AuthContent, AutoCapitalizeType, EButtonTheme, AuthHeading } from 'atoms';
import { sendEmail, getGuestToken } from 'core/reducers';
import { isAndroid, isIOS } from 'services/PlatformService';
import { COLORS } from 'core/constants';
import { ScreenHeader } from 'molecules';
import { useButtonLoading, useKeyboardListener } from 'hooks';

const validateEmail = (email: string) => {
  const reg = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  return reg.test(String(email).toLowerCase());
};

interface IProps {
  navigation: StackNavigationProp<{ TermsOfUse: undefined; Welcome: undefined }>;
  route: { params: { fromCart?: boolean } };
}

export const EmailForm = ({ navigation, route }: IProps) => {
  const [email, setEmail] = useState('');
  const buttonTranslateY = useMemo(() => new Animated.Value(1), []);
  const { isLoading, showButtonLoading } = useButtonLoading();
  const dispatch = useDispatch();
  const isValid = validateEmail(email);
  const { t } = useTranslation('emailForm');
  const fromCart = route?.params?.fromCart;
  const inputRef = useRef(null);

  const onChangeHandler = (text: string) => {
    setEmail(text.trim());
  };

  useEffect(() => {
    requestAnimationFrame(() => dispatch(getGuestToken()));

    if (isAndroid) {
      requestAnimationFrame(() => inputRef?.current?.focus());
    }
  }, [dispatch, inputRef]);

  const onKeyboardShow = useCallback(
    event => {
      Animated.timing(buttonTranslateY, {
        toValue: -event.endCoordinates.height - 20,
        easing: EasingNode.linear,
        duration: event.duration || 100,
      }).start();
    },
    [buttonTranslateY],
  );

  const onKeyboardHide = useCallback(
    event => {
      Animated.timing(buttonTranslateY, {
        toValue: 0,
        easing: EasingNode.linear,
        duration: event.duration || 100,
      }).start();
    },
    [buttonTranslateY],
  );

  useKeyboardListener(onKeyboardShow, onKeyboardHide);

  const onSubmit = () => {
    if (email.length > 70) {
      Alert.alert(t('Too long email'));
      return;
    }

    showButtonLoading();
    requestAnimationFrame(() => dispatch(sendEmail({ email, fromCart })));
  };

  const goBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  return (
    <>
      <StatusBar barStyle="light-content" />

      <ScreenHeader onPress={goBack} transparent>
        <Icon name={EIconsNames.arrow} width={24} height={24} />
      </ScreenHeader>
      <AuthContent>
        <AuthHeading>{t("What's your email?")}</AuthHeading>
        <Input
          ref={inputRef}
          onChangeHandler={onChangeHandler}
          value={email}
          label={t('Email')}
          isValid={isValid}
          inputColor={COLORS.charcoal}
          autoCapitalize={AutoCapitalizeType.none}
          withCheck={true}
          autoFocus={isIOS}
          labelColor={COLORS.charcoalLight}
          activeLabelColor={COLORS.charcoalLight}
          borderColor={COLORS.charcoal}
          activeBorderColor={COLORS.charcoal}
        />
        <ButtonWrapper style={{ transform: [{ translateY: buttonTranslateY }] }}>
          <Button
            text={t('Next')}
            onPress={onSubmit}
            theme={EButtonTheme.redLight}
            disabled={!isValid}
            isLoading={isLoading}
          />
        </ButtonWrapper>
      </AuthContent>
    </>
  );
};

const ButtonWrapper = styled(Animated.View)`
  display: flex;
  align-self: center;
  bottom: ${isIOS ? '13%' : '8%'};
  position: absolute;
`;
