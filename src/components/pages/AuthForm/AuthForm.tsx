import React, { useState, useEffect, useCallback, useRef } from 'react';
import styled from 'styled-components';

import { View, Text, Alert, StatusBar, TouchableOpacity } from 'react-native';
import { widthPercentageToDP } from 'react-native-responsive-screen';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTranslation } from 'react-i18next';
import Animated, { EasingNode } from 'react-native-reanimated';
import { useDispatch, useSelector } from 'react-redux';

import {
  Button,
  Icon,
  EIconsNames,
  Input,
  Avatar,
  HiddenPasswordBtn,
  EButtonTheme,
  AuthHeading,
  AuthContent,
} from 'atoms';

import { validatePassword } from 'helpers';
import { getFontFamily } from 'services/FontService';
import { SCREEN_HEIGHT, isIOS, isAndroid } from 'services/PlatformService';
import { ScreenHeader } from 'molecules';
import { useKeyboardListener } from 'hooks/useKeyboardListener';
import { useButtonLoading } from 'hooks';
import { resetAuth, resetError } from 'core';
import { COLORS } from 'core/constants';
import { getProfile } from 'core/selectors';
import { onSubmitAuthAction } from 'core/reducers';

interface IParams {
  first_name: string;
  last_name: string;
  email: string;
  image_url: string;
  fromCart: boolean;
}

interface IProps {
  navigation: StackNavigationProp<{ ResetEmailForm: { email: string } }>;
  route: { params: IParams };
}

export const AuthForm = ({ navigation: { goBack, navigate }, route }: IProps) => {
  const [seePass, setSeePass] = useState(false);
  const [password, setPassword] = useState('');
  const [translateY] = useState(new Animated.Value(0));
  const [opacity] = useState(new Animated.Value(1));
  const [buttonTranslateY] = useState(new Animated.Value(1));
  const dispatch = useDispatch();
  const { t } = useTranslation('authForm');
  const { isLoading, showButtonLoading, hideButtonLoading } = useButtonLoading();
  const { error } = useSelector(getProfile);
  const fromCart = route?.params.fromCart;
  const inputRef = useRef(null);

  const {
    params: { email, first_name: firstName, image_url: imageUrl, last_name: lastName },
  } = route;

  const onKeyboardShow = useCallback(
    event => {
      const delta = SCREEN_HEIGHT - event.endCoordinates.height;
      const duration = event.duration || 100;

      if (delta < 450) {
        Animated.timing(translateY, { toValue: -100, easing: EasingNode.linear, duration }).start();
        Animated.timing(opacity, { toValue: 0, easing: EasingNode.linear, duration }).start();

        Animated.timing(buttonTranslateY, {
          toValue: -event.endCoordinates.height + 50,
          easing: EasingNode.linear,
          duration: duration,
        }).start();

        return;
      }

      Animated.timing(buttonTranslateY, {
        toValue: -event.endCoordinates.height - 10,
        easing: EasingNode.linear,
        duration: duration,
      }).start();
    },
    [buttonTranslateY, translateY, opacity],
  );

  const onKeyboardHide = useCallback(
    event => {
      const delta = SCREEN_HEIGHT - event.endCoordinates.height;
      const duration = event.duration || 100;

      if (delta < 500) {
        Animated.timing(translateY, { toValue: 0, easing: EasingNode.linear, duration }).start();
        Animated.timing(opacity, { toValue: 1, easing: EasingNode.linear, duration }).start();
      }

      Animated.timing(buttonTranslateY, {
        toValue: 0,
        easing: EasingNode.linear,
        duration,
      }).start();
    },
    [buttonTranslateY],
  );

  useKeyboardListener(onKeyboardShow, onKeyboardHide);

  useEffect(() => {
    if (error?.message && error.message === 'Wrong password') {
      Alert.alert(t('Error'), t('Wrong password'));
      hideButtonLoading();
      dispatch(resetError());
      return;
    }

    if (error?.message && error.message === 'Deletion is failed') {
      Alert.alert(t('Deletion is failed'));
      hideButtonLoading();
      dispatch(resetError());
      return;
    }
  }, [error, t, dispatch]);

  useEffect(() => {
    if (isAndroid) {
      inputRef?.current?.focus();
    }
  }, [inputRef]);

  const onChangePassword = (text: string) => {
    setPassword(text.trim());
  };

  const onSubmitForm = () => {
    showButtonLoading();

    requestAnimationFrame(() => dispatch(onSubmitAuthAction({ email, password, fromCart })));
  };

  const onPressSeePassword = () => setSeePass(!seePass);
  const isValid = validatePassword(password);

  const goBackHandler = () => {
    requestAnimationFrame(() => dispatch(resetAuth()));
    goBack();
  };

  return (
    <>
      <StatusBar barStyle="light-content" />

      <ScreenHeader
        onPress={goBackHandler}
        transparent
        rightButton={
          <TouchableOpacity onPress={() => navigate('ResetEmailForm', { email })}>
            <ForgotPass>{t('Forgot Password')}</ForgotPass>
          </TouchableOpacity>
        }>
        <Icon name={EIconsNames.arrow} width={24} height={24} />
      </ScreenHeader>
      <Animated.View style={{ transform: [{ translateY }] }}>
        <AuthContent>
          <AuthHeading>{t('Enter your password')}</AuthHeading>
          <Member>
            <AvatarContainer>
              <Avatar imageUrl={imageUrl} firstName={firstName} lastName={lastName || ''} size={48} />
            </AvatarContainer>
            <EmailWrapper>
              <EmailHead>{t('Email')}</EmailHead>
              <EmailText numberOfLines={1}>{email}</EmailText>
            </EmailWrapper>
          </Member>
          <Input
            ref={inputRef}
            secureTextEntry={!seePass}
            onChangeHandler={onChangePassword}
            value={password}
            label={t('Password')}
            onIconPress={onPressSeePassword}
            isValid={validatePassword(password)}
            inputColor={COLORS.charcoal}
            withCheck={true}
            autoFocus={isIOS}
            labelColor={COLORS.charcoalLight}
            activeLabelColor={COLORS.charcoalLight}
            borderColor={COLORS.charcoal}
            activeBorderColor={COLORS.charcoal}>
            <HiddenPasswordBtn isActive={seePass} color={COLORS.charcoalLight} />
          </Input>
          <ButtonWrapper style={{ transform: [{ translateY: buttonTranslateY }] }}>
            <Button
              text={t('Sign In')}
              onPress={onSubmitForm}
              theme={EButtonTheme.redLight}
              disabled={!isValid}
              isLoading={isLoading}
            />
          </ButtonWrapper>
        </AuthContent>
      </Animated.View>
    </>
  );
};

const ButtonWrapper = styled(Animated.View)`
  position: absolute;
  bottom: ${isIOS ? '13%' : '9%'};
  width: 100%;
  align-items: center;
  margin-left: 16px;
`;

const ForgotPass = styled(Text)`
  font-size: 18px;
  line-height: 20px;
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('AlegreyaSans', 500)};
`;

const Member = styled(View)`
  flex-direction: row;
  height: 88px;
  margin-bottom: 40px;
  align-items: center;
  border-width: 1px;
  border-color: ${COLORS.divider};
`;

const AvatarContainer = styled(View)`
  padding-left: ${widthPercentageToDP(3)};
  padding-right: 20px;
`;

const EmailHead = styled(Text)`
  color: ${COLORS.charcoalLight};
  font-size: 14px;
  line-height: 20px;
  margin-bottom: 4px;
  text-transform: uppercase;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
`;

const EmailText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-weight: bold;
  font-size: 18px;
  line-height: 20px;
  width: ${widthPercentageToDP(66)};
  color: ${COLORS.charcoal};
`;

const EmailWrapper = styled(View)`
  max-width: 100%;
  overflow: hidden;
`;
