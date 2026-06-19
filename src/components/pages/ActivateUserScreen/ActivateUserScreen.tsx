import React, { useEffect } from 'react';
import styled from 'styled-components';

import { View, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import SplashScreen from 'react-native-splash-screen';

import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { isIOS } from 'services/PlatformService';

import { Icon, EIconsNames, Button, EButtonTheme } from 'atoms';
import { InfoBaseComponent } from 'organisms';
import { useDispatch, useSelector } from 'react-redux';
import { getProfile, selectIsGuest } from 'core/selectors';
import { resendActivation, unauthorizeAction, logOutAction } from 'core';
import { StackNavigationProp } from '@react-navigation/stack';

interface IProps {
  navigation: StackNavigationProp<{ Welcome: undefined }>;
  route: any;
}

export const ActivateUserScreen = ({ navigation }: IProps) => {
  const { t } = useTranslation('authForm');

  const { title, text } = {
    title: t('Account not activated'),
    text: t('Please activate your account with the activation link in the email'),
  };

  const dispatch = useDispatch();
  const { email, error } = useSelector(getProfile);
  const isGuest = useSelector(selectIsGuest);

  const onPress = () => {
    dispatch(resendActivation({ email }));
  };

  const goToLogin = () => {
    if (!isGuest) {
      dispatch(unauthorizeAction());
      dispatch(logOutAction());
    }

    if (isGuest) {
      navigation.reset({
        index: 0,
        routes: [{ name: 'Welcome' }],
      });
    }
  };

  useEffect(() => {
    SplashScreen.hide();
  }, []);

  useEffect(() => {
    if (error?.message && error.message === 'Resend activation link is failed') {
      Alert.alert(t('Error'), t('Resend activation link is failed'));
      return;
    }

    if (error) {
      Alert.alert(error?.message);
      return;
    }
  }, [error]);

  const renderButtons = (
    <ButtonContainer>
      <Button text={t('Go to main page')} theme={EButtonTheme.border} onPress={goToLogin} />
      <Box>
        <Button text={t('Resend activation link')} theme={EButtonTheme.black} onPress={onPress} />
      </Box>
    </ButtonContainer>
  );

  return (
    <InfoBaseComponent
      icon={<Icon name={EIconsNames.activateImage} width={wp(90)} height={hp(40)} />}
      heading={title}
      text={text}
      children={renderButtons}
    />
  );
};

const ButtonContainer = styled(View)`
  position: absolute;
  bottom: ${isIOS ? hp(4) : hp(5)};
  justify-content: space-between;
`;

const Box = styled(View)`
  margin-top: 20px;
`;
