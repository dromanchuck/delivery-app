import React, { useEffect, useMemo } from 'react';
import styled from 'styled-components';
import { View, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { StackNavigationProp } from '@react-navigation/stack';

import { InfoBaseComponent } from 'organisms';
import { EIconsNames, Button, Icon, EButtonTheme } from 'atoms';
import { resendActivation } from 'core';
import { getProfile, selectIsGuest } from 'core/selectors';
import { isIOS } from 'services/PlatformService';

interface IProps {
  navigation: StackNavigationProp<{ Welcome: undefined; Providers: undefined }>;
  route: any;
}

export const StatusUserActivation = ({ navigation, route }: IProps) => {
  const { t } = useTranslation('authForm');
  const dispatch = useDispatch();
  const { email, error } = useSelector(getProfile);
  const isGuest = useSelector(selectIsGuest);

  useEffect(() => {
    if (error?.message && error.message === 'Resend activation link is failed') {
      Alert.alert(t('Error'), t('Resend activation link is failed'));
    }
  }, [error]);

  const onPress = () => {
    dispatch(resendActivation({ email }));
  };

  const status = useMemo(() => {
    if (!route.params) {
      return '';
    }
    if (route.params && route.params.status) {
      return route.params.status;
    }
    return '';
  }, [route]);

  const isSuccess = status.indexOf('error') === -1;

  const { title, text, btnText } = {
    title: isSuccess ? t('Email confirmed') : t('Account not activated'),
    text: isSuccess ? t('Your registration is now completed') : t('Try again'),
    btnText: isSuccess ? t('Continue') : t('Resend activation link'),
  };

  const goToLogin = () => {
    if (!isGuest) {
      navigation.navigate('Providers');
    }

    if (isGuest) {
      navigation.reset({
        index: 0,
        routes: [{ name: 'Welcome' }],
      });
    }
  };

  const renderButtons = (
    <ButtonContainer>
      <Button onPress={isSuccess ? goToLogin : onPress} text={btnText} theme={EButtonTheme.black} />
      {!isSuccess && (
        <Box>
          <Button onPress={goToLogin} text={t('Go to main page')} theme={EButtonTheme.border} />
        </Box>
      )}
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
