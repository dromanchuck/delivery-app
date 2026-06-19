import React from 'react';
import styled from 'styled-components';
import { View, StatusBar, ScrollView } from 'react-native';
import { useOnceCallback } from 'hooks';

import { WINDOW_WIDTH } from 'services/PlatformService';
import { FadeTransition, Icon, EIconsNames } from 'atoms';
import { RecommendProviderTitles } from './RecommendProviderTitles';
import { ScreenHeader } from 'molecules';

interface IProps {
  children: any;
  title?: string;
  subTitle?: string;
  navigation: any;
  headerTitle: string;
  isScroll?: boolean;
  isClose?: boolean;
  fullWidth?: boolean;
  goBackHandler?: () => void;
  customGoBackHandler?: () => void;
}

const renderContent = (title: string, subTitle: string, children: any, fullWidth?: boolean) => (
  <Content>
    <RecommendProviderTitles title={title} subTitle={subTitle} fullWidth={fullWidth} />
    <View>{children}</View>
  </Content>
);

export const RecommendProviderTemplate = ({
  navigation,
  title,
  subTitle,
  children,
  headerTitle,
  isScroll = false,
  isClose = false,
  fullWidth = false,
  customGoBackHandler,
}: IProps) => {
  const goBackHandler = useOnceCallback(navigation.goBack);

  return (
    <RecommendProviderContainer>
      <StatusBar barStyle="light-content" animated={true} />
      <ScreenHeader text={headerTitle} onPress={customGoBackHandler ? customGoBackHandler : goBackHandler}>
        {isClose ? (
          <Icon name={EIconsNames.close} width={12} height={12} />
        ) : (
          <Icon name={EIconsNames.arrow} width={24} height={24} />
        )}
      </ScreenHeader>
      <Wrapper>
        <FadeTransition
          style={{
            width: fullWidth ? WINDOW_WIDTH : WINDOW_WIDTH - 32,
            height: '100%',
          }}>
          {isScroll ? (
            <ScrollView
              showsVerticalScrollIndicator={false}
              bounces={false}
              contentContainerStyle={{ padding: 0, margin: 0 }}>
              {renderContent(title, subTitle, children, fullWidth)}
            </ScrollView>
          ) : (
            <View>{renderContent(title, subTitle, children)}</View>
          )}
        </FadeTransition>
      </Wrapper>
    </RecommendProviderContainer>
  );
};

const RecommendProviderContainer = styled(View)`
  min-height: 100%;
  width: 100%;
`;

const Wrapper = styled(View)`
  width: ${WINDOW_WIDTH};
  align-items: center;
  flex: 1;
`;

const Content = styled(View)`
  width: 100%;
`;
