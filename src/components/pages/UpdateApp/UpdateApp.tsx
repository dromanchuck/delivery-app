import React, { useEffect } from 'react';
import styled from 'styled-components';
import { View, Linking, StatusBar } from 'react-native';
import { useTranslation } from 'react-i18next';
import SplashScreen from 'react-native-splash-screen';

import { EIconsNames, EButtonTheme, Button } from 'atoms';
import { ExtraPage } from 'organisms';
import { isIOS, isAndroid } from 'services/PlatformService';
import { COLORS } from 'core/constants';

export const UpdateApp = () => {
  const { t } = useTranslation('updateApp');

  const { title, text, icon, width, height, btnText } = {
    title: t('Please update to the latest version'),
    text: t('description'),
    icon: EIconsNames.updateApp,
    width: 126,
    height: 100,
    btnText: t('Update now'),
  };

  useEffect(() => {
    SplashScreen.hide();
  }, []);

  const updateApp = () => {
    if (isIOS) {
      Linking.openURL('https://apps.apple.com/app/id1508184665');
      return;
    }

    if (isAndroid) {
      Linking.openURL('https://play.google.com/store/apps/details?id=com.delivery-app.client');
      return;
    }
  };

  return (
    <Wrapper>
      <StatusBar barStyle="dark-content" />
      <ExtraPage title={title} text={text} icon={icon} width={width} height={height}>
        <Button onPress={updateApp} text={btnText} theme={EButtonTheme.black} />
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
