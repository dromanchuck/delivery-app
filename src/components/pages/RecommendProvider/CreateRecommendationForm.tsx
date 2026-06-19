import React, { useState } from 'react';
import styled from 'styled-components';
import { View, Text, Keyboard } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import Animated, { EasingNode } from 'react-native-reanimated';
import { heightPercentageToDP, widthPercentageToDP } from 'react-native-responsive-screen';

import { Button, Input, FadeTransition, EButtonTheme } from 'atoms';
import { createRecommendationProviderAction, IState, setRecommendProviderFormAction } from 'core';
import { isIOS, WINDOW_HEIGHT } from 'services/PlatformService';
import { validateName } from 'helpers';
import { languagesSelector } from 'core/selectors';
import { useOnceCallback } from 'hooks';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';
import { useKeyboardListener } from 'hooks/useKeyboardListener';

export const CreateRecommendationForm = () => {
  const { t } = useTranslation('recommendProvider');
  const error = useSelector(({ recommendProvider: { error } }: IState) => error);

  const dispatch = useDispatch();

  const { activeLanguage } = useSelector(languagesSelector);

  const [providerForm, setProviderForm] = useState({
    name: '',
    street: '',
    zip_code: '',
    city: '',
    country: activeLanguage === 'Deutsch' ? 'Deutschland' : 'Germany',
  });

  const [translateY] = useState(new Animated.Value(0));
  const [buttonBottom] = useState(new Animated.Value(20));
  const [showHeader, setShowHeader] = useState(false);

  const onChangeHandler = (field: string) => (text: string) => {
    setProviderForm({ ...providerForm, [field]: text });
  };

  const submit = useOnceCallback(() => {
    Keyboard.dismiss();
    dispatch(setRecommendProviderFormAction(providerForm));
    dispatch(createRecommendationProviderAction());
  }, error);

  const isValidate =
    validateName(providerForm.name) &&
    validateName(providerForm.street) &&
    validateName(providerForm.zip_code) &&
    validateName(providerForm.city) &&
    validateName(providerForm.country);

  const isSmallDevice = WINDOW_HEIGHT < 800;
  const isUpForm = WINDOW_HEIGHT < 700;

  useKeyboardListener(
    event => {
      setShowHeader(false);

      const duration = event.duration || 100;

      Animated.timing(buttonBottom, {
        toValue: isSmallDevice ? event.endCoordinates.height - (isIOS ? 30 : 70) : event.endCoordinates.height - 50,
        easing: EasingNode.linear,
        duration,
      }).start();

      Animated.timing(translateY, {
        toValue: isUpForm ? -50 : 0,
        easing: EasingNode.linear,
        duration: 100,
      }).start();
    },
    () => {
      setShowHeader(true);

      Animated.timing(buttonBottom, {
        toValue: 20,
        easing: EasingNode.linear,
        duration: 100,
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
      {showHeader && <Heading>{t('Enter the data of the shop')}</Heading>}
      <Content>
        <InfoContainer>
          <FadeTransition>
            <Form style={{ transform: [{ translateY }] }}>
              <InputWrapper>
                <Input
                  value={providerForm.name}
                  label={t('Name of the shop')}
                  onChangeHandler={onChangeHandler('name')}
                  autoFocus={true}
                  withCheck={true}
                  isValid={validateName(providerForm.name)}
                  inputColor={COLORS.charcoal}
                  activeLabelColor={COLORS.charcoalLight}
                  labelColor={COLORS.charcoalLight}
                  borderColor={COLORS.charcoal}
                  activeBorderColor={COLORS.charcoal}
                />
              </InputWrapper>
              <InputWrapper>
                <Input
                  value={providerForm.street}
                  label={t('Street and Number')}
                  onChangeHandler={onChangeHandler('street')}
                  isValid={validateName(providerForm.street)}
                  inputColor={COLORS.charcoal}
                  activeLabelColor={COLORS.charcoalLight}
                  labelColor={COLORS.charcoalLight}
                  borderColor={COLORS.charcoal}
                  activeBorderColor={COLORS.charcoal}
                />
              </InputWrapper>

              <InputWrapper>
                <InputHalfLeft>
                  <Input
                    value={providerForm.zip_code}
                    label={t('ZIP CODE')}
                    onChangeHandler={onChangeHandler('zip_code')}
                    isValid={validateName(providerForm.zip_code)}
                    inputColor={COLORS.charcoal}
                    activeLabelColor={COLORS.charcoalLight}
                    labelColor={COLORS.charcoalLight}
                    borderColor={COLORS.charcoal}
                    activeBorderColor={COLORS.charcoal}
                  />
                </InputHalfLeft>

                <InputHalf>
                  <Input
                    value={providerForm.city}
                    label={t('City')}
                    onChangeHandler={onChangeHandler('city')}
                    isValid={validateName(providerForm.city)}
                    inputColor={COLORS.charcoal}
                    activeLabelColor={COLORS.charcoalLight}
                    labelColor={COLORS.charcoalLight}
                    borderColor={COLORS.charcoal}
                    activeBorderColor={COLORS.charcoal}
                  />
                </InputHalf>
              </InputWrapper>
            </Form>
          </FadeTransition>
        </InfoContainer>
      </Content>
      <SubmitButton style={{ bottom: buttonBottom }}>
        <Button
          onPress={submit}
          text={t('Generate Recommendation')}
          theme={EButtonTheme.redLight}
          disabled={!isValidate}
          isFullWidth={true}
        />
      </SubmitButton>
    </Container>
  );
};

const Container = styled(View)`
  height: ${WINDOW_HEIGHT - heightPercentageToDP(22)};
  width: 100%;
`;

const InputWrapper = styled(View)`
  margin: 16px 0;
  width: 100%;
  flex-direction: row;
`;

const SubmitButton = styled(Animated.View)`
  width: 100%;
  position: absolute;
  bottom: 0;
`;

const InfoContainer = styled(View)`
  width: 100%;
`;

const Form = styled(Animated.View)`
  position: relative;
  align-items: center;
  margin-bottom: 70px;
  padding: 16px 0;
`;

const Content = styled(View)`
  width: 100%;
  align-items: center;
`;

const InputHalf = styled(View)`
  width: ${widthPercentageToDP(47)};
`;

const InputHalfLeft = styled(View)`
  width: ${widthPercentageToDP(40)};
  margin-right: 16;
`;

const Heading = styled(Text)`
  text-align: left;
  font-size: 36px;
  line-height: 48px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  padding-right: 100;
`;
