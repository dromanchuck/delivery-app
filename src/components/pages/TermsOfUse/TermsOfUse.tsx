import React, { useEffect } from 'react';
import styled from 'styled-components';
import Animated from 'react-native-reanimated';

import { View, StatusBar, ActivityIndicator, Alert } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import HTML from 'react-native-render-html';

import { Icon, EIconsNames, FadeTransition } from 'atoms';
import { ScreenHeader } from 'molecules';
import { getTermsAndPoliciesAction, IState, resetTermsAndPoliciesAction } from 'core';
import { WINDOW_HEIGHT } from 'services/PlatformService';
import { htmlStylesContent } from 'core/constants';
import { formatterRedactorContent } from 'helpers/textFormatter';

interface IProps {
  navigation: StackNavigationProp<{}>;
  route: any;
}

export const TermsOfUse = ({ navigation }: IProps) => {
  const { t } = useTranslation('welcome');
  const dispatch = useDispatch();
  const error = useSelector(({ terms: { error } }: IState) => error);

  useEffect(() => {
    dispatch(getTermsAndPoliciesAction({ type: 'TermsAndConditionsCustomer' }));

    if (error?.message) {
      Alert.alert(error?.message);
    }
  }, [dispatch, error]);

  const { content } = useSelector(({ terms }: IState) => terms);
  const correctedContent = formatterRedactorContent(content);

  useEffect(() => {
    return () => {
      dispatch(resetTermsAndPoliciesAction());
    };
  }, [dispatch]);

  return (
    <>
      <StatusBar barStyle="light-content" />

      <OuterWrapper>
        <ScreenHeader text={t('Terms of use')} onPress={navigation.goBack}>
          <Icon name={EIconsNames.arrow} width={24} height={24} />
        </ScreenHeader>
        <FadeTransition>
          <BodyWrapper>
            {!content ? (
              <View style={{ marginTop: 180 }}>
                <ActivityIndicator />
              </View>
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
    </>
  );
};

const OuterWrapper = styled(View)`
  height: 100%;
  border-radius: 15px;
  min-height: ${WINDOW_HEIGHT};
`;

const HtmlScrollContainer = styled(Animated.ScrollView)`
  width: 100%;
  padding: 0 16px;
`;

const HtmlWrapper = styled(View)`
  padding: 0;
  margin: 0;
`;

const BodyWrapper = styled(View)`
  min-height: ${WINDOW_HEIGHT};
`;
