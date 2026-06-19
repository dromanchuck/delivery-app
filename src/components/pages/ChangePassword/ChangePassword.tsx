import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { View, Alert, ScrollView, StatusBar } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackNavigationProp } from '@react-navigation/stack';
import { useDispatch, useSelector } from 'react-redux';
import Animated, { EasingNode } from 'react-native-reanimated';
import { heightPercentageToDP } from 'react-native-responsive-screen';

import { ScreenHeader } from 'molecules';
import { Button, Input, EIconsNames, HiddenPasswordBtn, Icon, EButtonTheme } from 'atoms';
import { applyChangePassword } from 'core';
import { useKeyboardListener, useOnceCallback } from 'hooks';
import { isIOS } from 'services/PlatformService';
import { getProfile } from 'core/selectors';
import { validatePassword } from 'helpers';
import { COLORS } from 'core/constants';

export interface IChangePasswordData {
  password: string;
  newPassword: string;
}

interface IProps {
  navigation: StackNavigationProp<{ EditAccount: undefined }>;
}

export const ChangePassword = ({ navigation }: IProps) => {
  const { t } = useTranslation('changePassword');
  const { error, success } = useSelector(getProfile);

  const dispatch = useDispatch();

  const [seePass, setSeePass] = useState(false);
  const [seeNewPass, setSeeNewPass] = useState(false);
  const [seeConfirmPass, setSeeConfirmPass] = useState(false);

  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [selectedLineIndex, setSelectedLineIndex] = useState(0);
  const [translateY] = useState(new Animated.Value(0));
  const [buttonTranslateY] = useState(new Animated.Value(0));

  useKeyboardListener(
    () => {},
    () => {
      setSelectedLineIndex(0);
    },
  );

  useEffect(() => {
    if (success) {
      Alert.alert(t('Your password has been changed'));
      return;
    }

    if (error?.message && error.message === 'Please, input correct current password') {
      Alert.alert(t('Error'), t(error.message));
      return;
    }

    if (error) {
      Alert.alert(t('Error'), t(error.message));
      return;
    }
  }, [error, success]);

  const validateConfirmation = (newPass: string, confPass: string) => newPass === confPass;
  const onChangePassword = (value: string) => setPassword(value);
  const onChangeNewPassword = (value: string) => setNewPassword(value);
  const onChangeConfirmPassword = (value: string) => setConfirmPassword(value);

  const validConfirmation = validateConfirmation(newPassword, confirmPassword);

  const changePassword = () => {
    if (password && newPassword && validConfirmation) {
      dispatch(
        applyChangePassword({
          password,
          newPassword,
        }),
      );
    }

    if (password && newPassword && !validConfirmation) {
      Alert.alert(t('Confirm Password'), t('Passwords do not match'));
    }

    return;
  };

  const goBackHandler = useOnceCallback(navigation.goBack);

  const setInputIndex = (index: number) => {
    setSelectedLineIndex(index);
  };

  useEffect(() => {
    Animated.timing(translateY, {
      toValue: (isIOS ? -70 : -80) * selectedLineIndex,
      easing: EasingNode.linear,
      duration: 100,
    }).start();

    if (selectedLineIndex === 2) {
      Animated.timing(buttonTranslateY, {
        toValue: -heightPercentageToDP(40),
        easing: EasingNode.linear,
        duration: 100,
      }).start();
    }

    if (selectedLineIndex !== 2) {
      Animated.timing(buttonTranslateY, {
        toValue: 0,
        easing: EasingNode.linear,
        duration: 100,
      }).start();
    }
  }, [selectedLineIndex]);

  return (
    <>
      <StatusBar barStyle="light-content" />
      <ScreenHeader text={t('Change Password')} onPress={goBackHandler} transparent>
        <Icon name={EIconsNames.arrow} width={24} height={24} />
      </ScreenHeader>
      <Content bounces={false}>
        <PasswordInfoContainer>
          <PasswordForm style={{ transform: [{ translateY }] }}>
            <InputWrapper>
              <Input
                value={password}
                secureTextEntry={!seePass}
                label={t('Password')}
                onChangeHandler={onChangePassword}
                onIconPress={() => setSeePass(!seePass)}
                labelColor={COLORS.charcoalLight}
                inputColor={COLORS.charcoal}
                borderColor={COLORS.charcoal}
                activeLabelColor={COLORS.charcoalLight}
                autoFocus={true}
                withCheck={true}
                onFocus={() => setInputIndex(0)}>
                <HiddenPasswordBtn isActive={seePass} color={COLORS.charcoalLight} opacity={0.74} />
              </Input>
            </InputWrapper>

            <InputWrapper>
              <Input
                value={newPassword}
                secureTextEntry={!seeNewPass}
                label={t('New Password')}
                onChangeHandler={onChangeNewPassword}
                onIconPress={() => setSeeNewPass(!seeNewPass)}
                labelColor={COLORS.charcoalLight}
                inputColor={COLORS.charcoal}
                borderColor={COLORS.charcoal}
                activeLabelColor={COLORS.charcoalLight}
                withCheck={true}
                isValid={validatePassword(newPassword)}
                onFocus={() => setInputIndex(1)}>
                <HiddenPasswordBtn isActive={seeNewPass} color={COLORS.charcoalLight} opacity={0.74} />
              </Input>
            </InputWrapper>

            <InputWrapper>
              <Input
                value={confirmPassword}
                secureTextEntry={!seeConfirmPass}
                label={t('Confirm Password')}
                onChangeHandler={onChangeConfirmPassword}
                onIconPress={() => setSeeConfirmPass(!seeConfirmPass)}
                labelColor={COLORS.charcoalLight}
                inputColor={COLORS.charcoal}
                borderColor={COLORS.charcoal}
                activeLabelColor={COLORS.charcoalLight}
                withCheck={true}
                isValid={validatePassword(confirmPassword)}
                onFocus={() => setInputIndex(2)}>
                <HiddenPasswordBtn isActive={seeConfirmPass} color={COLORS.charcoalLight} opacity={0.74} />
              </Input>
            </InputWrapper>
          </PasswordForm>
        </PasswordInfoContainer>
      </Content>
      <ChangePasswordButton style={{ transform: [{ translateY: buttonTranslateY }] }}>
        <Button onPress={changePassword} text={t('Change Password')} theme={EButtonTheme.red} width={91.5} />
      </ChangePasswordButton>
    </>
  );
};

const InputWrapper = styled(View)`
  padding: 16px 0;
  width: 100%;
`;

const ChangePasswordButton = styled(Animated.View)`
  position: absolute;
  bottom: 40;
  width: 100%;
  align-items: center;
`;

const PasswordInfoContainer = styled(View)`
  width: 100%;
`;

const PasswordForm = styled(Animated.View)`
  position: relative;
  align-items: center;
  margin-top: ${heightPercentageToDP(4)};
  margin-bottom: 70px;
  padding: 16px;
`;

const Content = styled(ScrollView)`
  width: 100%;
  height: 100%;
  padding-bottom: 80px;
`;
