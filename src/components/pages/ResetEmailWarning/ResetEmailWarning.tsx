import React from 'react';
import styled from 'styled-components';

import { StatusBar, View } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTranslation } from 'react-i18next';

import { ExtraPage } from 'organisms';
import { EIconsNames, Button, EButtonTheme } from 'atoms';
import { COLORS } from 'core/constants';

interface IProps {
  navigation: StackNavigationProp<{ Welcome: undefined }>;
}

export const ResetEmailWarning = ({ navigation }: IProps) => {
  const { t } = useTranslation('passwordRestore');

  const { title, text, icon, width, height, btnWelcome } = {
    title: t('Check your email'),
    text: t('You will receive an email with a link to reset your password'),
    icon: EIconsNames.activateImage,
    width: 300,
    height: 300,
    btnWelcome: t('Done'),
  };

  const onPressOnMain = () => {
    navigation.navigate('Welcome');
  };

  return (
    <Wrapper>
      <StatusBar barStyle="dark-content" />
      <ExtraPage title={title} text={text} icon={icon} width={width} height={height}>
        <ButtonWrapper>
          <Button onPress={onPressOnMain} text={btnWelcome} theme={EButtonTheme.black} />
        </ButtonWrapper>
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

const ButtonWrapper = styled(View)``;
