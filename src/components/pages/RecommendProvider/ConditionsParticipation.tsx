import React, { useEffect } from 'react';
import styled from 'styled-components';
import Animated from 'react-native-reanimated';

import { View, ActivityIndicator, SafeAreaView } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import HTML from 'react-native-render-html';

import { FadeTransition, Icon, EIconsNames, Header } from 'atoms';

import { IState, getConditionsParticipation } from 'core';
import { WINDOW_HEIGHT } from 'services/PlatformService';
import { COLORS, htmlStylesContent } from 'core/constants';
import { formatterRedactorContent } from 'helpers/textFormatter';

interface IProps {
  navigation: StackNavigationProp<{}>;
  route: any;
}

export const ConditionsParticipation = ({ navigation }: IProps) => {
  const { t } = useTranslation('recommendProvider');
  const dispatch = useDispatch();
  const conditionsParticipation = useSelector(
    ({ recommendProvider: { conditionsParticipation } }: IState) => conditionsParticipation,
  );

  const correctedContent = formatterRedactorContent(conditionsParticipation?.content);

  useEffect(() => {
    dispatch(getConditionsParticipation());
  }, [dispatch]);

  return (
    <Wrapper>
      <OuterWrapper>
        <Header text={t('Conditions of participation')} onPress={() => navigation.goBack()}>
          <Icon name={EIconsNames.arrow} width={18} height={18} />
        </Header>
        <FadeTransition>
          <BodyWrapper>
            {!conditionsParticipation ? (
              <ActivityIndicator style={{ marginTop: 180 }} />
            ) : (
              <HtmlWrapper>
                <HtmlScrollContainer
                  contentContainerStyle={{ paddingBottom: 140, paddingTop: 0 }}
                  scrollEventThrottle={20}>
                  <HTML html={correctedContent} tagsStyles={htmlStylesContent} />
                </HtmlScrollContainer>
              </HtmlWrapper>
            )}
          </BodyWrapper>
        </FadeTransition>
      </OuterWrapper>
    </Wrapper>
  );
};

const OuterWrapper = styled(View)`
  background: ${COLORS.eggWhite};
  height: 100%;
  border-radius: 15px;
  min-height: ${WINDOW_HEIGHT};
`;

const HtmlScrollContainer = styled(Animated.ScrollView)`
  width: 100%;
  padding: 0 16px;
`;

const HtmlWrapper = styled(View)`
  background-color: ${COLORS.eggWhite};

  padding: 0;
  margin: 0;
`;

const Wrapper = styled(SafeAreaView)`
  background-color: ${COLORS.tabasco};
`;

const BodyWrapper = styled(View)`
  background: ${COLORS.eggWhite};
  min-height: ${WINDOW_HEIGHT};
`;
