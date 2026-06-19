import React from 'react';
import styled from 'styled-components';

import { View, StatusBar } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTranslation } from 'react-i18next';

import { Icon, EIconsNames } from 'atoms';
import { ScreenHeader } from 'molecules';
import WebView from 'react-native-webview';
import { WINDOW_HEIGHT } from 'services/PlatformService';

interface IProps {
  navigation: StackNavigationProp<{}>;
  route: any;
}

export const HelpCenter = ({ navigation }: IProps) => {
  const { t } = useTranslation('termsOfUse');

  return (
    <>
      <StatusBar barStyle="light-content" />
      <Container>
        <ScreenHeader text={t('Help-Center')} onPress={navigation.goBack} transparent>
          <Icon name={EIconsNames.arrow} width={24} height={24} />
        </ScreenHeader>
        <BodyWrapper>
          <WebView style={{ backgroundColor: 'transparent' }} source={{ uri: 'https://support.julienne.com' }} />
        </BodyWrapper>
      </Container>
    </>
  );
};

const Container = styled(View)`
  flex: 1;
`;

const BodyWrapper = styled(View)`
  min-height: ${WINDOW_HEIGHT - 50};
`;
