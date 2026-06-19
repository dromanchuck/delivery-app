import React, { useState, useEffect, useMemo } from 'react';
import { View, SafeAreaView, TouchableOpacity, Keyboard, Alert, StatusBar } from 'react-native';
import styled from 'styled-components';
import { useSelector, useDispatch } from 'react-redux';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTranslation } from 'react-i18next';

import {
  Button,
  Icon,
  EIconsNames,
  Input,
  HiddenPasswordBtn,
  EButtonTheme,
  AuthHeading,
  TopBar,
  AuthContent,
} from 'atoms';

import { getGuestToken, setNewPassword, IState, clearsendResetEmailStatus } from 'core';
import { validatePassword } from 'helpers';
import { COLORS } from 'core/constants';

interface IProps {
  navigation: StackNavigationProp<{ EmailForm: undefined; Welcome: undefined }>;
  route: any;
}

export const SetNewPasswordForm = ({ navigation: { navigate }, route }: IProps) => {
  const dispatch = useDispatch();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [seeNewPass, setSeeNewPass] = useState(false);
  const [seeConfirmPass, setSeeConfirmPass] = useState(false);

  const { t } = useTranslation('passwordRestore');

  const isPasswordValid = useMemo(() => validatePassword(password), [password]);
  const isConfirmPasswordValid = useMemo(() => validatePassword(confirmPassword) && password === confirmPassword, [
    confirmPassword,
    password,
  ]);

  const token = useMemo(() => {
    if (route.params) {
      return route.params.token;
    }
    return null;
  }, [route]);

  useEffect(() => {
    dispatch(getGuestToken());
  }, [dispatch]);

  const onSubmit = () => {
    dispatch(setNewPassword({ password: confirmPassword, reset_token: token }));
    Keyboard.dismiss();
  };

  const { loading, success, error } = useSelector((state: IState) => state.setNewPassword);

  useEffect(() => {
    if (success === true) {
      dispatch(clearsendResetEmailStatus());
      Alert.alert(t('Your password has been changed'));
      navigate('EmailForm');
    } else if (success === false) {
      if (error) {
        dispatch(clearsendResetEmailStatus());
        Alert.alert(t('Error'), t('Change password is failed'));
      }
    }
  }, [dispatch, error, navigate, success]);

  return (
    <>
      <StatusBar barStyle="dark-content" />
      <>
        <SafeAreaView>
          <Wrapper>
            <TopBar>
              <TouchableOpacity onPress={() => navigate('Welcome')} style={{ width: 30 }}>
                <Icon name={EIconsNames.arrow} width={18} height={18} />
              </TouchableOpacity>
            </TopBar>
            <AuthContent>
              <AuthHeading>{t('New Password')}</AuthHeading>
              <InputWrapper>
                <Input
                  secureTextEntry={!seeNewPass}
                  onChangeHandler={setPassword}
                  value={password}
                  label={t('New Password')}
                  onIconPress={() => setSeeNewPass(!seeNewPass)}
                  inputColor={COLORS.charcoal}
                  labelColor={COLORS.charcoalLight}
                  activeLabelColor={COLORS.charcoalLight}
                  borderColor={COLORS.charcoal}
                  activeBorderColor={COLORS.charcoal}
                  isValid={isPasswordValid}
                  withCheck={true}>
                  <HiddenPasswordBtn isActive={seeNewPass} color={COLORS.charcoalLight} opacity={0.34} />
                </Input>
              </InputWrapper>

              <InputWrapper>
                <Input
                  secureTextEntry={!seeConfirmPass}
                  onChangeHandler={setConfirmPassword}
                  value={confirmPassword}
                  label={t('Confirm password')}
                  onIconPress={() => setSeeConfirmPass(!seeConfirmPass)}
                  isValid={isConfirmPasswordValid}
                  inputColor={COLORS.charcoal}
                  labelColor={COLORS.charcoalLight}
                  activeLabelColor={COLORS.charcoalLight}
                  borderColor={COLORS.charcoal}
                  activeBorderColor={COLORS.charcoal}
                  withCheck={true}>
                  <HiddenPasswordBtn isActive={seeConfirmPass} color={COLORS.charcoalLight} opacity={0.34} />
                </Input>
              </InputWrapper>

              <ButtonWrapper>
                <Button
                  text={t('Change Password')}
                  onPress={onSubmit}
                  theme={EButtonTheme.red}
                  disabled={!isConfirmPasswordValid}
                  loading={loading}
                />
              </ButtonWrapper>
            </AuthContent>
          </Wrapper>
        </SafeAreaView>
      </>
    </>
  );
};

const Wrapper = styled(View)`
  margin: 0 auto;
  position: relative;
  height: 100%;
`;

const ButtonWrapper = styled(View)`
  display: flex;
  align-self: center;
  bottom: 5%;
  position: absolute;
`;

const InputWrapper = styled(View)`
  margin: 16px 0;
  padding: 16px 0;
  width: 100%;
`;
