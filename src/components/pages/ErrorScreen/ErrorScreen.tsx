import React, { useMemo } from 'react';
import styled from 'styled-components';
import { StatusBar, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackNavigationProp } from '@react-navigation/stack';

import { ExtraPage } from 'organisms';
import { EIconsNames, Button, EButtonTheme } from 'atoms';

interface IProps {
  navigation: StackNavigationProp<{ Providers: undefined; ProvidersNavigator: undefined }>;
  route?: any;
}

export const ErrorScreen = ({ navigation: { navigate }, route }: IProps) => {
  const { t } = useTranslation('error');
  const { title, text, icon, width, height, btnText } = {
    title: t('Internal Server Error'),
    text: t('Please be patient or try again later'),
    icon: EIconsNames.error,
    width: 126,
    height: 100,
    btnText: t('Try again'),
  };

  const onPress = () => {
    navigate('ProvidersNavigator');
  };

  const status = useMemo(() => {
    if (route.params) {
      return route.params.status;
    }
    return null;
  }, [route]);

  return (
    <Wrapper>
      <StatusBar barStyle="dark-content" />
      <ExtraPage statusError={status} title={title} text={text} icon={icon} width={width} height={height}>
        <Button onPress={onPress} text={btnText} theme={EButtonTheme.black} />
      </ExtraPage>
    </Wrapper>
  );
};

const Wrapper = styled(View)`
  height: 100%;
  width: 100%;
  padding-bottom: 40px;
`;
