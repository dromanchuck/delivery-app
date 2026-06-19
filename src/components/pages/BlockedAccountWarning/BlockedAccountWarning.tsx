import React from 'react';
import styled from 'styled-components';

import { StatusBar, View } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTranslation } from 'react-i18next';

import { ExtraPage } from 'organisms';
import { EIconsNames, Button, EButtonTheme } from 'atoms';
import { COLORS } from 'core/constants';

interface IProps {
  navigation: StackNavigationProp<{}>;
}

export const BlockedAccountWarning = ({ navigation }: IProps) => {
  const { t } = useTranslation('error');

  const { title, text, icon, width, height, btnReset, btnWelcome } = {
    title: t('Your account is locked'),
    text: t('Reset your password to unlock the account'),
    icon: EIconsNames.error,
    width: 126,
    height: 100,
    btnReset: t('Reset Password'),
    btnWelcome: t('Back to Main Page'),
  };

  const onPressReset = () => {
    navigation.navigate('ResetEmailForm');
  };

  const onPressOnMain = () => {
    navigation.navigate('Welcome');
  };

  return (
    <Wrapper>
      <StatusBar barStyle="dark-content" />
      <ExtraPage title={title} text={text} icon={icon} width={width} height={height}>
        <ButtonsWrapper>
          <Button onPress={onPressReset} text={btnReset} theme={EButtonTheme.border} />
          <Button onPress={onPressOnMain} text={btnWelcome} theme={EButtonTheme.black} />
        </ButtonsWrapper>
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

const ButtonsWrapper = styled(View)`
  height: 116px;
  justify-content: space-between;
`;
