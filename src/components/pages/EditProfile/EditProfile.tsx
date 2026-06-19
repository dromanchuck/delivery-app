import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { View, Text, Alert, ScrollView, StatusBar } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackNavigationProp } from '@react-navigation/stack';
import { useSelector, useDispatch } from 'react-redux';
import Animated, { EasingNode, useValue } from 'react-native-reanimated';
import { heightPercentageToDP } from 'react-native-responsive-screen';

import { updateAccountAction } from 'core';
import { validateName, validatePhone } from 'helpers';

import { Avatar, Button, Input, Icon, EIconsNames, EButtonTheme } from 'atoms';
import { ScreenHeader } from 'molecules';
import { getFontFamily } from 'services/FontService';
import { isIOS } from 'services/PlatformService';
import { COLORS } from 'core/constants';
import { useKeyboardListener } from 'hooks';
import { getProfile } from 'core/selectors';

interface IProps {
  navigation: StackNavigationProp<{}>;
}

export const EditProfile = ({ navigation }: IProps) => {
  const { t } = useTranslation('editProfile');
  const dispatch = useDispatch();
  const [lineIndex, setLineIndex] = useState(0);
  const contentTranslateY = useValue(0);
  const buttonTranslateY = useValue(0);

  const { firstName, lastName, imageUrl, email, imageID, language, error, phone_number } = useSelector(getProfile);

  const [firstNameState, setFirstNameState] = useState(firstName);
  const [lastNameState, setLastNameState] = useState(lastName);
  const [emailState, setEmailState] = useState(email);
  const [phoneState, setPhoneState] = useState(phone_number);

  useEffect(() => {
    setFirstNameState(firstName);
    setLastNameState(lastName);
    setEmailState(email);
    setPhoneState(phone_number);
  }, [firstName, lastName, email, phone_number]);

  const isFirstNameValid = validateName(firstNameState);
  const isLastNameValid = validateName(lastNameState);
  const isPhoneValid = validatePhone(phoneState);

  const saveChanges = () => {
    if (!isFirstNameValid) {
      Alert.alert(t('First name must be at least 2 symbols'));
      return;
    }

    if (!isLastNameValid) {
      Alert.alert(t('Last name must be at least 2 symbols'));
      return;
    }

    if (firstNameState.length > 40) {
      Alert.alert(t('First name is too long (maximum is 40 characters).'));
      return;
    }

    if (lastNameState.length > 40) {
      Alert.alert(t('Last name is too long (maximum is 40 characters).'));
      return;
    }

    if (!isPhoneValid) {
      Alert.alert(t('Phone must be at least 5 symbols'));
      return;
    }

    dispatch(
      updateAccountAction({
        firstName: firstNameState,
        lastName: lastNameState,
        email: emailState,
        imageID,
        language,
        phone_number: phoneState,
      }),
    );

    navigation.goBack();
  };
  const updateFirstName = (text: string) => setFirstNameState(text);
  const updateLastName = (text: string) => setLastNameState(text);
  const updateEmail = (text: string) => setEmailState(text);
  const updatePhone = (text: string) => setPhoneState(text.replace(/[^0-9+]/g, ''));

  useKeyboardListener(
    () => {},
    () => {
      Animated.timing(contentTranslateY, { toValue: 0, easing: EasingNode.linear, duration: 300 }).start();
      Animated.timing(buttonTranslateY, { toValue: 0, easing: EasingNode.linear, duration: 300 }).start();
    },
  );

  useEffect(() => {
    if (error?.message && error?.message === 'Update is failed') {
      Alert.alert(t('Error', 'Update is failed'));
    }
  }, [error]);

  useEffect(() => {
    Animated.timing(contentTranslateY, { toValue: -lineIndex * 100, easing: EasingNode.linear, duration: 300 }).start();

    if (lineIndex > 1) {
      Animated.timing(buttonTranslateY, { toValue: -290, easing: EasingNode.linear, duration: 300 }).start();
    }
  }, [lineIndex]);

  const setLineIndexHandler = (index: number) => () => {
    setLineIndex(index);
  };

  const scrollY = Animated.interpolateNode(contentTranslateY, {
    inputRange: [-5, 0],
    outputRange: [100, 0],
    extrapolate: Animated.Extrapolate.CLAMP,
  });

  return (
    <>
      <StatusBar barStyle="light-content" />
      <ScreenHeader text={t('Edit Profile')} onPress={navigation.goBack} scrollY={scrollY} transparent>
        <Icon name={EIconsNames.arrow} width={24} height={24} />
      </ScreenHeader>

      <UserInfoContainer bounces={false}>
        <Animated.View style={{ transform: [{ translateY: contentTranslateY }] }}>
          <AvatarContainer>
            <Circle>
              <Avatar firstName={firstNameState} lastName={lastNameState} imageUrl={imageUrl} size={80} />
            </Circle>
            <Name>
              {firstName} {lastName}
            </Name>
            <Email>{email}</Email>
          </AvatarContainer>
          <UserForm>
            <InputWrapper>
              <Input
                value={firstNameState}
                label={t('First name')}
                onChangeHandler={updateFirstName}
                onFocus={setLineIndexHandler(1)}
                inputColor={COLORS.charcoal}
                labelColor={COLORS.charcoalLight}
                activeLabelColor={COLORS.charcoalLight}
                borderColor={COLORS.charcoal}
                activeBorderColor={COLORS.charcoal}
              />
            </InputWrapper>
            <InputWrapper>
              <Input
                value={lastNameState}
                label={t('Last name')}
                onChangeHandler={updateLastName}
                onFocus={setLineIndexHandler(2)}
                inputColor={COLORS.charcoal}
                labelColor={COLORS.charcoalLight}
                activeLabelColor={COLORS.charcoalLight}
                borderColor={COLORS.charcoal}
                activeBorderColor={COLORS.charcoal}
              />
            </InputWrapper>
            <InputWrapper>
              <Input
                editable={false}
                value={emailState}
                label={t('Email')}
                onChangeHandler={updateEmail}
                inputColor={COLORS.charcoal}
                labelColor={COLORS.charcoalLight}
                activeLabelColor={COLORS.charcoalLight}
                borderColor={COLORS.charcoal}
                activeBorderColor={COLORS.charcoal}
              />
            </InputWrapper>
            <InputWrapper>
              <Input
                value={phoneState}
                label={t('Phone number')}
                onChangeHandler={updatePhone}
                inputColor={COLORS.charcoal}
                labelColor={COLORS.charcoalLight}
                activeLabelColor={COLORS.charcoalLight}
                borderColor={COLORS.charcoal}
                activeBorderColor={COLORS.charcoal}
                onFocus={setLineIndexHandler(2)}
                keyboardType={'numbers-and-punctuation'}
              />
              <PhoneHint>{t('Shops may call you if any questions')}</PhoneHint>
            </InputWrapper>
          </UserForm>
        </Animated.View>
      </UserInfoContainer>

      <SaveChangesButton style={{ transform: [{ translateY: buttonTranslateY }] }}>
        <Button onPress={saveChanges} text={t('Save Changes')} theme={EButtonTheme.red} width={94} />
      </SaveChangesButton>
    </>
  );
};

const UserInfoContainer = styled(ScrollView)`
  width: 100%;
  height: 100%;
`;

const UserForm = styled(Animated.View)`
  position: relative;
  align-items: center;
  padding: 16px;
`;

const AvatarContainer = styled(View)`
  background: ${COLORS.tabasco};
  width: 100%;
  height: 170;
  align-items: center;
  justify-content: center;
`;

const SaveChangesButton = styled(Animated.View)`
  position: absolute;
  bottom: ${isIOS ? heightPercentageToDP(0) : 100};
  padding-bottom: 24;
  width: 100%;
  align-items: center;
`;

const InputWrapper = styled(View)`
  margin-bottom: 24;
  width: 100%;
`;

const Circle = styled(View)`
  border: 2px solid ${COLORS.eggWhite};
  border-radius: 60;
  margin-bottom: 8;
`;

const Name = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  font-size: 18px;
  line-height: 24px;
  color: ${COLORS.eggWhite};
`;

const Email = styled(Text)`
  font-size: 16px;
  line-height: 20px;
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  color: ${COLORS.tabascoDark};
`;

const PhoneHint = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-size: 14px;
  line-height: 20px;
  color: ${COLORS.grey};
  text-align: left;
  margin-top: 8px;
`;
