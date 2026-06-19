import React, { useEffect } from 'react';
import styled from 'styled-components';
import { View, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';
import { StackNavigationProp } from '@react-navigation/stack';

import { ExtraPage } from 'organisms/ExtraPage';
import { EIconsNames, Button, EButtonTheme } from 'atoms';
import { resendActivation, logOutAction, unauthorizeAction } from 'core/reducers';
import { getProfile, selectIsGuest } from 'core/selectors';
import { COLORS } from 'core/constants';

interface IProps {
  navigation: StackNavigationProp<{ Welcome: undefined; Providers: undefined }>;
}

export const ConfirmEmail = ({ navigation }: IProps) => {
  const { t } = useTranslation('authForm');
  const { t: tWelcome } = useTranslation('welcome');

  const { email, error } = useSelector(getProfile);
  const isGuest = useSelector(selectIsGuest);

  const { title, text, icon, width, height } = {
    title: `${t('Confirmation sent to your email')} ${email}`,
    text: t('Please, check your email'),
    icon: EIconsNames.activateImage,
    width: 300,
    height: 300,
    btnText: t('Sign In'),
  };

  const dispatch = useDispatch();

  useEffect(() => {
    if (error?.message && error.message === 'Resend activation link is failed') {
      Alert.alert(t('Error'), t('Resend activation link is failed'));
    }
  }, [error]);

  const onPress = () => {
    dispatch(resendActivation({ email }));
    Alert.alert(t('Confirmation sent to your email'));
  };

  const goToLogin = () => {
    requestAnimationFrame(() => {
      if (!isGuest) {
        dispatch(unauthorizeAction());
        dispatch(logOutAction());

        setTimeout(() => {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Welcome' }],
          });
        }, 300);
      }

      if (isGuest) {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Welcome' }],
        });
      }
    });
  };

  return (
    <Wrapper>
      <ExtraPage title={title} text={text} icon={icon} width={width} height={height}>
        <Button onPress={onPress} text={t('Resend activation link')} theme={EButtonTheme.black} />
        <Box>
          <Button onPress={goToLogin} text={tWelcome('Guest access')} theme={EButtonTheme.border} />
        </Box>
      </ExtraPage>
    </Wrapper>
  );
};

const Wrapper = styled(View)`
  height: 100%;
  background-color: ${COLORS.eggWhite};
  width: 100%;
  padding-bottom: 40px;
`;

const Box = styled(View)`
  margin-top: 10px;
`;
