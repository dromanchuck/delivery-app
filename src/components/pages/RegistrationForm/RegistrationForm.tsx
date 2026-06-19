import React, { useState, useEffect, RefObject, useMemo, useCallback, useRef } from 'react';
import { View, TextInput } from 'react-native';
import styled from 'styled-components';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTranslation } from 'react-i18next';
import Animated, { EasingNode } from 'react-native-reanimated';
import { heightPercentageToDP } from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';
import { ScrollView } from 'react-native-gesture-handler';

import { Button, Icon, EIconsNames, Input, HiddenPasswordBtn, EButtonTheme, AuthContent, AuthHeading } from 'atoms';

import { isIOS, SCREEN_HEIGHT } from 'services/PlatformService';
import { validatePassword, validateName } from 'helpers';
import { useButtonLoading, useOnceCallback } from 'hooks';

import { ScreenHeader } from 'molecules';
import { COLORS } from 'core/constants';
import { useKeyboardListener } from 'hooks/useKeyboardListener';
import { sendRegistrationData } from 'core/reducers';

interface IRegistrationFormRouteParams {
  params: {
    email: string;
    fromCart: boolean;
  };
}
interface IProps {
  navigation: StackNavigationProp<{}>;
  route: IRegistrationFormRouteParams;
}

const inputDefaultProps = {
  inputColor: COLORS.charcoal,
  labelColor: COLORS.charcoalLight,
  activeLabelColor: COLORS.charcoalLight,
  borderColor: COLORS.charcoal,
  activeBorderColor: COLORS.charcoal,
  withCheck: true,
};

export const RegistrationForm = ({
  navigation: { goBack },
  route: {
    params: { email, fromCart },
  },
}: IProps) => {
  const [seePass, setSeePass] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [password, setPassword] = useState('');
  const [selectedLineIndex, setSelectedIndex] = useState(0);
  const dispatch = useDispatch();

  const onChangeFirstName = (text: string) => setFirstName(text);
  const onChangeLastName = (text: string) => setLastName(text);
  const onChangePassword = (text: string) => setPassword(text.trim());
  const onPressSeePassword = () => setSeePass(!seePass);

  const { t } = useTranslation('registerForm');
  const isValid = validatePassword(password) && validateName(firstName) && validateName(lastName);
  const translateY = useMemo(() => new Animated.Value(0), []);
  const buttonTranslateY = useMemo(() => new Animated.Value(0), []);
  const headerOpacity = useMemo(() => new Animated.Value(1), []);
  const [withShadow, setWithShadow] = useState(false);

  const [moveContent, setMoveContent] = useState(false);
  const { isLoading, showButtonLoading } = useButtonLoading();

  const ref0: RefObject<TextInput> | null = useRef(null);
  const ref1: RefObject<TextInput> | null = useRef(null);
  const ref2: RefObject<TextInput> | null = useRef(null);

  const refs = [ref0, ref1, ref2];

  useEffect(() => {
    ref0?.current?.focus();
  }, [ref0]);

  const setInputIndex = (index: number) => () => {
    if (moveContent) {
      setSelectedIndex(index);
    }
  };

  const animateTranslateY = (toValue: number) =>
    Animated.timing(translateY, {
      toValue,
      easing: EasingNode.linear,
      duration: 100,
    }).start();

  const animateButtonTranslateY = (toValue: number) =>
    Animated.timing(buttonTranslateY, {
      toValue,
      easing: EasingNode.linear,
      duration: 100,
    }).start();

  const animateOpacity = (toValue: number) =>
    Animated.timing(headerOpacity, {
      toValue,
      easing: EasingNode.linear,
      duration: 100,
    }).start();

  useEffect(() => {
    if (selectedLineIndex === 0 || selectedLineIndex === 1) {
      animateTranslateY(0);
      animateButtonTranslateY(0);
      animateOpacity(1);
      setWithShadow(false);

      return;
    }

    if (selectedLineIndex === 2) {
      const isSmall = SCREEN_HEIGHT < 736;

      animateButtonTranslateY(isSmall ? heightPercentageToDP(-30) : heightPercentageToDP(-35));
      animateTranslateY(isSmall ? heightPercentageToDP(-20) : heightPercentageToDP(-10));
      animateOpacity(0);
      setWithShadow(true);

      return;
    }

    animateButtonTranslateY(0);
  }, [buttonTranslateY, selectedLineIndex, translateY]);

  const onKeyboardShow = useCallback(
    event => {
      const delta = SCREEN_HEIGHT - event.endCoordinates.height;

      if (delta < 530) {
        setMoveContent(true);
        return;
      }

      animateButtonTranslateY(-event.endCoordinates.height + 30);
    },
    [setMoveContent, animateButtonTranslateY],
  );

  const onKeyboardHide = useCallback(
    _event => {
      requestAnimationFrame(() => setSelectedIndex(0));

      animateButtonTranslateY(0);
    },
    [setSelectedIndex, animateButtonTranslateY],
  );

  useKeyboardListener(onKeyboardShow, onKeyboardHide);

  const sendRegistrationDataHandler = useOnceCallback(() => {
    showButtonLoading();
    requestAnimationFrame(() => dispatch(sendRegistrationData({ firstName, lastName, password, email, fromCart })));
  });

  const onSubmitEditing = (index: number) => () => {
    if (index !== 2) {
      refs[index + 1]?.current?.focus();
    }
  };

  return (
    <>
      <ScreenHeader onPress={goBack} text={withShadow ? t('One more step') : ''}>
        <Icon name={EIconsNames.arrow} width={24} height={24} />
      </ScreenHeader>
      <Wrapper bounces={moveContent} contentContainerStyle={{ paddingBottom: moveContent ? 400 : 0 }}>
        <AuthContent>
          <Animated.View style={{ transform: [{ translateY }] }}>
            <AuthHeading>{t('One more step')}</AuthHeading>
            <InputWrapper>
              <InputContainer>
                <Input
                  ref={ref0}
                  onChangeHandler={onChangeFirstName}
                  value={firstName}
                  label={t('First Name')}
                  isValid={validateName(firstName)}
                  autoFocus={isIOS}
                  onFocus={setInputIndex(0)}
                  onSubmitEditing={onSubmitEditing(0)}
                  {...inputDefaultProps}
                />
              </InputContainer>
              <InputContainer>
                <Input
                  ref={ref1}
                  onChangeHandler={onChangeLastName}
                  value={lastName}
                  label={t('Last Name')}
                  isValid={validateName(lastName)}
                  onFocus={setInputIndex(1)}
                  onSubmitEditing={onSubmitEditing(1)}
                  {...inputDefaultProps}
                />
              </InputContainer>
              <InputContainer>
                <Input
                  ref={ref2}
                  secureTextEntry={!seePass}
                  onChangeHandler={onChangePassword}
                  onIconPress={onPressSeePassword}
                  value={password}
                  label={t('Password')}
                  isValid={validatePassword(password)}
                  onFocus={setInputIndex(2)}
                  onSubmitEditing={onSubmitEditing(2)}
                  {...inputDefaultProps}>
                  <HiddenPasswordBtn isActive={seePass} color={COLORS.charcoalLight} />
                </Input>
              </InputContainer>
            </InputWrapper>
          </Animated.View>
        </AuthContent>
      </Wrapper>
      <ButtonWrapper style={{ transform: [{ translateY: buttonTranslateY }] }}>
        <Button
          text={t('Sign Up')}
          onPress={sendRegistrationDataHandler}
          theme={EButtonTheme.redLight}
          disabled={!isValid}
          isLoading={isLoading}
        />
      </ButtonWrapper>
    </>
  );
};

const Wrapper = styled(ScrollView)`
  margin: 0 auto;
  height: 100%;
`;

const ButtonWrapper = styled(Animated.View)`
  display: flex;
  align-self: center;
  position: absolute;
  bottom: 68;
`;

const InputWrapper = styled(Animated.View)`
  justify-content: space-between;
`;

const InputContainer = styled(View)`
  margin-bottom: 30;
`;
