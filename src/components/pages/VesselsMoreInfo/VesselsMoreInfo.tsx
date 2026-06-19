import React from 'react';
import styled from 'styled-components';

import { View, StatusBar } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTranslation } from 'react-i18next';
import WebView from 'react-native-webview';

import { Icon, EIconsNames } from 'atoms';
import { ScreenHeader } from 'molecules';
import { WINDOW_HEIGHT } from 'services/PlatformService';

interface IProps {
  navigation: StackNavigationProp<{}>;
  route: any;
}

export const VesselsMoreInfo = ({ navigation }: IProps) => {
  const { t } = useTranslation('vessels');

  return (
    <>
      <StatusBar barStyle="light-content" />

      <Container>
        <ScreenHeader text={t('Reusable bowls')} onPress={navigation.goBack}>
          <Icon name={EIconsNames.arrow} width={24} height={24} />
        </ScreenHeader>
        <BodyWrapper>
          <WebView
            style={{ backgroundColor: 'transparent' }}
            source={{ uri: 'https://julienne.com/mehrwegschalen_app' }}
          />
        </BodyWrapper>
      </Container>
    </>
  );
};

const Container = styled(View)`
  flex: 1;
`;

const BodyWrapper = styled(View)`
  min-height: ${WINDOW_HEIGHT - 70};
`;
