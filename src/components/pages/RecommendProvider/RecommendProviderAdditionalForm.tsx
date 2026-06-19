import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { View, Alert, Text, ActivityIndicator } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackNavigationProp } from '@react-navigation/stack';
import { useDispatch, useSelector } from 'react-redux';
import Animated, { EasingNode } from 'react-native-reanimated';
import { heightPercentageToDP } from 'react-native-responsive-screen';

import { Button, Input, FadeTransition, EButtonTheme } from 'atoms';
import {
  setRecommendProviderFormAction,
  createRecommendationProviderAction,
  setRecommendProviderStateForm,
} from 'core';
import { isIOS, WINDOW_HEIGHT } from 'services/PlatformService';
import { LayoutSwitch } from './LayoutSwitch';
import { selectRecommendationProviderStateForm } from 'core/selectors';
import { useKeyboardListener } from 'hooks/useKeyboardListener';

interface IProps {
  navigation: StackNavigationProp<{ Providers: undefined }>;
}

export const RecommendProviderAdditionalForm = ({ navigation }: IProps) => {
  const { t } = useTranslation('recommendProvider');

  const dispatch = useDispatch();

  const [additionalForm, setAdditionalForm] = useState({
    additional_text: '',
    anonymously: false,
    provide_email: false,
  });

  const [translateY] = useState(new Animated.Value(0));
  const [buttonBottom] = useState(new Animated.Value(20));
  const { loading, error, success } = useSelector(selectRecommendationProviderStateForm);

  useEffect(() => {
    if (success) {
      Alert.alert(t('success'));

      setTimeout(() => {
        dispatch(setRecommendProviderStateForm({ loading: false, success: false, error: false }));
        navigation.navigate('Providers');
      }, 2500);
    }

    if (error) {
      Alert.alert(t('error'));
    }
  }, [loading, error, success]);

  const onChangeHandler = (field: string) => (text: string | boolean) => {
    setAdditionalForm({ ...additionalForm, [field]: text });
  };

  const submit = () => {
    dispatch(setRecommendProviderFormAction(additionalForm));
    dispatch(createRecommendationProviderAction());
  };

  useKeyboardListener(
    event => {
      const duration = event.duration;

      Animated.timing(buttonBottom, {
        toValue: event.endCoordinates.height,
        easing: EasingNode.linear,
        duration,
      }).start();

      Animated.timing(translateY, {
        toValue: 0,
        easing: EasingNode.linear,
        duration: 100,
      }).start();
    },
    () => {
      Animated.timing(buttonBottom, {
        toValue: 20,
        easing: EasingNode.linear,
        duration: 160,
      }).start();

      Animated.timing(translateY, {
        toValue: 0,
        easing: EasingNode.linear,
        duration: 100,
      }).start();
    },
  );

  return (
    <Container>
      <Content>
        <FadeTransition>
          <InfoContainer>
            <Form style={{ transform: [{ translateY }] }}>
              <InputWrapper>
                <Input
                  value={additionalForm.additional_text}
                  label={t('Text message')}
                  onChangeHandler={onChangeHandler('additional_text')}
                  labelColor={'#b2b2b2'}
                  inputColor={'#07010F'}
                  borderColor={'#eee'}
                  multiline={true}
                />
              </InputWrapper>
            </Form>
            <Prompt>{t('description')}</Prompt>
            <LayoutSwitch
              isActive={additionalForm.anonymously}
              onChange={onChangeHandler('anonymously')}
              text={t('anonymously')}
            />
            <LayoutSwitch
              isActive={additionalForm.provide_email}
              onChange={onChangeHandler('provide_email')}
              text={t('provide_email')}
            />
          </InfoContainer>
        </FadeTransition>
        {loading && (
          <Indicator>
            <ActivityIndicator size="large" />
          </Indicator>
        )}
      </Content>
      <SubmitButton style={{ bottom: buttonBottom }}>
        <ButtonWrapper>
          <Button onPress={submit} text={t('Send recommendation')} theme={EButtonTheme.yellow} isFullWidth={true} />
        </ButtonWrapper>
      </SubmitButton>
    </Container>
  );
};

const Container = styled(View)`
  height: ${WINDOW_HEIGHT - heightPercentageToDP(isIOS ? 23 : 24)};
  align-items: center;
  position: relative;
`;

const InputWrapper = styled(View)`
  margin: 16px 0;
  width: 100%;
`;

const SubmitButton = styled(Animated.View)`
  position: absolute;
  margin-bottom: 20px;
  width: 100%;
`;

const InfoContainer = styled(View)`
  width: 100%;
  padding-bottom: 100px;
`;

const Form = styled(Animated.View)`
  position: relative;
  align-items: center;
  margin-bottom: 20px;
  background-color: #fff;
  border-radius: 12px;
  padding: 16px;
`;

const Content = styled(View)``;

const Prompt = styled(Text)`
  font-size: 12;
  color: #07010f;
  padding-bottom: 20px;
`;

const Indicator = styled(View)`
  height: 100%;
  width: 100%;
  position: absolute;
  align-items: center;
  justify-content: center;
`;

const ButtonWrapper = styled(View)`
  background-color: #f8f8f8;
  border-radius: 32px;
`;
