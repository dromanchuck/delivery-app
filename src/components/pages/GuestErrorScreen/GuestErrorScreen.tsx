import React from 'react';
import styled from 'styled-components';
import { StatusBar, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackNavigationProp } from '@react-navigation/stack';

import { ExtraPage } from 'organisms';
import { EIconsNames, Button, EButtonTheme } from 'atoms';
import { COLORS } from 'core/constants';

interface IProps {
  navigation: StackNavigationProp<{ Welcome: undefined }>;
}

export const GuestErrorScreen = ({ navigation: { navigate } }: IProps) => {
  const { t } = useTranslation('authForm');

  const { title, text, icon, width, height, btnText } = {
    title: t('Not available in guest mode'),
    text: t('Please log in with your account or register'),
    icon: EIconsNames.error,
    width: 126,
    height: 100,
    btnText: t('Go to main page'),
  };

  const goToLogin = () => {
    requestAnimationFrame(() => navigate('Welcome'));
  };

  return (
    <Wrapper>
      <StatusBar barStyle="dark-content" />
      <ExtraPage title={title} text={text} icon={icon} width={width} height={height}>
        <Button onPress={goToLogin} text={btnText} theme={EButtonTheme.black} />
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
