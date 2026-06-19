import React, {
  useRef,
  useState,
  useCallback,
  RefObject,
  useMemo,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from 'react';

import styled from 'styled-components';
import BottomSheet from 'reanimated-bottom-sheet';
import { Text, View, Keyboard, TextInput, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ScrollView, Switch } from 'react-native-gesture-handler';
import Animated, { useAnimatedRef, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useDispatch, useSelector } from 'react-redux';
import { heightPercentageToDP } from 'react-native-responsive-screen';

import { useBottomSheet, useKeyboardListener } from 'hooks';
import { BottomSheetInput as Input, BottomSheetHeader } from 'molecules';
import { COLORS } from 'core/constants';
import { SCREEN_HEIGHT, SCREEN_WIDTH } from 'services/PlatformService';
import { getFontFamily } from 'services/FontService';
import { AutoCapitalizeType, Button, EButtonTheme } from 'atoms';
import { changeAddress as changeAddressAction, updateAccountAction } from 'core/reducers';
import { getProfile, selectPhoneNumber, selectSaveAddress, selectDefaultAddress } from 'core/selectors';
import { validatePhone } from 'helpers';

import { validateForm } from './helpers';

export const AddressMenu = forwardRef(({}, refObj) => {
  const { t } = useTranslation('addressMenu');
  const { t: tProfile } = useTranslation('editProfile');

  const { callbackNode, ref, hide, background, show } = useBottomSheet();
  const address = useSelector(selectDefaultAddress);

  useImperativeHandle(refObj, () => ({ show }));

  const firstNameRef: RefObject<TextInput> = useRef(null);
  const scrollViewRef: RefObject<ScrollView> = useAnimatedRef();

  const buttonTranslateY = useSharedValue(0);

  const dispatch = useDispatch();
  const profile = useSelector(getProfile);
  const phoneNumber = useSelector(selectPhoneNumber);
  const defaultSaveAddress = useSelector(selectSaveAddress);

  const [firstName, setFirstName] = useState(address?.firstName || profile.firstName || '');
  const [secondName, setSecondName] = useState(address?.secondName || profile.lastName || '');
  const [address1, setAddress1] = useState(address?.address1 || '');
  const [address2, setAddress2] = useState(address?.address2 || '');
  const [zipCode, setZipCode] = useState(address?.zipCode || '');
  const [city, setCity] = useState(address?.city || '');
  const [floor, setFloor] = useState(address?.floor || '');
  const [company, setCompany] = useState(address?.company || '');
  const [phone, setPhone] = useState(phoneNumber) || '';
  const [focusedLineIndex, setFocusedLineIndex] = useState(0);
  const isSmall = SCREEN_HEIGHT < 815;
  const [scrollEnabled, setScrollEnabled] = useState(isSmall);
  const isPhoneValid = validatePhone(phone);
  const [saveAddress, setSaveAddress] = useState(defaultSaveAddress);

  const changePhone = useCallback(
    (phone: string) => {
      dispatch(
        updateAccountAction({
          ...profile,
          phone_number: phone,
        }),
      );
    },
    [dispatch, profile],
  );

  const onOpenStart = useCallback(() => {
    firstNameRef?.current?.focus();

    setPhone(phoneNumber);
  }, [firstNameRef, phoneNumber]);

  const onCloseEnd = useCallback(() => {
    if (address) {
      const { firstName, secondName, address1, address2, zipCode, company, city, floor } = address;

      setFirstName(firstName || profile.firstName);
      setSecondName(secondName || profile.lastName);
      setAddress1(address1);
      setAddress2(address2);
      setZipCode(zipCode);
      setCity(city);
      setFloor(floor);
      setCompany(company);
      setPhone(phoneNumber);
      setSaveAddress(defaultSaveAddress);
    }
  }, [
    address,
    setFirstName,
    setSecondName,
    setAddress1,
    setAddress2,
    setZipCode,
    setCity,
    setFloor,
    setCompany,
    profile,
    phoneNumber,
    setPhone,
    setSaveAddress,
    defaultSaveAddress,
  ]);

  const changeAddress = useCallback(() => {
    if (!isPhoneValid) {
      Alert.alert(tProfile('Phone must be at least 5 symbols'));

      return;
    }

    hide();

    requestAnimationFrame(() => {
      dispatch(
        changeAddressAction({
          address: { firstName, secondName, address1, address2, zipCode: zipCode?.trim(), city, floor, company },
          saveAddress,
        }),
      );

      changePhone(phone);
    });
  }, [
    isPhoneValid,
    hide,
    changePhone,
    phone,
    dispatch,
    firstName,
    secondName,
    address1,
    address2,
    zipCode,
    city,
    floor,
    company,
    saveAddress,
    tProfile,
  ]);

  const isValidForm = useMemo(() => {
    return validateForm({ firstName, secondName, address1, zipCode, address2, city, company, floor, phone });
  }, [firstName, secondName, address1, zipCode, address2, city, company, floor, phone]);

  useEffect(() => {
    scrollViewRef?.current?.scrollTo({ y: isSmall ? focusedLineIndex * 80 : focusedLineIndex * 60 });
  }, [focusedLineIndex, isSmall, setFocusedLineIndex]);

  useKeyboardListener(
    () => {
      setScrollEnabled(true);
      buttonTranslateY.value = -50;
    },
    () => {
      buttonTranslateY.value = 0;
      scrollViewRef?.current?.scrollTo({ y: 0 });

      if (!isSmall) {
        setScrollEnabled(false);
      }
    },
  );

  const onFocus = useCallback(
    (index: number) => () => {
      setFocusedLineIndex(index);
    },
    [setFocusedLineIndex],
  );

  const onChangeFloor = useCallback(
    (value: string) => {
      setFloor(value.replace('.', ''));
    },
    [setFloor],
  );

  const style = useAnimatedStyle(() => {
    return { transform: [{ translateY: withTiming(buttonTranslateY.value, { duration: 300 }) }] };
  }, [buttonTranslateY]);

  const renderContent = () => {
    return (
      <Wrapper>
        <Container
          ref={scrollViewRef}
          contentContainerStyle={{ paddingBottom: 300 }}
          showsVerticalScrollIndicator={false}
          scrollEnabled={isSmall || scrollEnabled}
          keyboardDismissMode="none"
          keyboardShouldPersistTaps="handled">
          <InputRow>
            <LeftPart>
              <Input
                ref={firstNameRef}
                value={firstName}
                label={t('First Name')}
                onChangeHandler={value => setFirstName(value)}
                onFocus={onFocus(0)}
                autoCapitalize={AutoCapitalizeType.words}
              />
            </LeftPart>
            <RightPart>
              <Input
                value={secondName}
                label={t('Last Name')}
                onChangeHandler={value => setSecondName(value)}
                onFocus={onFocus(0)}
                autoCapitalize={AutoCapitalizeType.words}
              />
            </RightPart>
          </InputRow>
          <InputRow>
            <Input
              value={phone}
              label={tProfile('Phone number')}
              onChangeHandler={value => setPhone(value)}
              onFocus={onFocus(1)}
              keyboardType={'phone-pad'}
            />
          </InputRow>
          <InputRow>
            <Input
              value={address1}
              label={t('Address 1')}
              onChangeHandler={value => setAddress1(value)}
              onFocus={onFocus(1)}
              autoCapitalize={AutoCapitalizeType.words}
            />
          </InputRow>
          <InputRow>
            <Input
              value={address2}
              label={t('Address 2')}
              onChangeHandler={value => setAddress2(value)}
              onFocus={onFocus(2)}
              labelPostFix={t('optional')}
              autoCapitalize={AutoCapitalizeType.words}
            />
          </InputRow>
          <InputRow>
            <LeftPart>
              <Input
                value={zipCode}
                label={t('Zip-Code')}
                onChangeHandler={value => setZipCode(value)}
                onFocus={onFocus(3)}
              />
            </LeftPart>
            <RightPart>
              <Input
                value={city}
                label={t('City')}
                onChangeHandler={value => setCity(value)}
                onFocus={onFocus(3)}
                autoCapitalize={AutoCapitalizeType.words}
              />
            </RightPart>
          </InputRow>
          <InputRow>
            <LeftPart>
              <Input
                value={floor}
                label={t('Floor')}
                onChangeHandler={onChangeFloor}
                onFocus={onFocus(4)}
                keyboardType={'decimal-pad'}
                labelPostFix={t('optional')}
              />
            </LeftPart>
            <RightPart>
              <Input
                value={company}
                label={t('Company name')}
                onChangeHandler={value => setCompany(value)}
                onFocus={onFocus(4)}
                labelPostFix={t('optional')}
              />
            </RightPart>
          </InputRow>
          <ToggleRow>
            <ToggleText>{t('Save this address for later')}</ToggleText>
            <Switch
              trackColor={{ false: COLORS.charcoal, true: COLORS.tabasco }}
              thumbColor={COLORS.eggWhite}
              ios_backgroundColor={COLORS.charcoal}
              value={saveAddress}
              onValueChange={setSaveAddress}
            />
          </ToggleRow>
          <ButtonWrapper style={style}>
            <Button
              text={t('Add address')}
              theme={EButtonTheme.redLight}
              disabled={!isValidForm}
              onPress={changeAddress}
            />
          </ButtonWrapper>
        </Container>
      </Wrapper>
    );
  };

  const renderHeaderComponent = useCallback(() => {
    return <BottomSheetHeader onPress={hide} text={t('Add address')} />;
  }, [hide, t]);

  return (
    <>
      {background}
      <BottomSheet
        callbackNode={callbackNode}
        renderHeader={renderHeaderComponent}
        renderContent={renderContent}
        ref={ref}
        snapPoints={[0, SCREEN_HEIGHT - 80]}
        initialSnap={0}
        onCloseStart={Keyboard.dismiss}
        onCloseEnd={onCloseEnd}
        onOpenStart={onOpenStart}
        enabledInnerScrolling={true}
      />
    </>
  );
});

const Container = styled(Animated.ScrollView)`
  background: ${COLORS.eggWhite};
  padding-left: 16;
  padding-right: 16;
  padding-top: 26;
  width: 100%;
`;

const InputRow = styled(View)`
  flex-direction: row;
  margin-bottom: 26;
`;

const LeftPart = styled(View)`
  margin-right: 17;
  width: ${(SCREEN_WIDTH - 50) / 2};
`;

const RightPart = styled(View)`
  width: ${(SCREEN_WIDTH - 50) / 2};
`;

const ButtonWrapper = styled(Animated.View)`
  align-items: center;
  width: 100%;
  margin-top: ${heightPercentageToDP(8)};
`;

const Wrapper = styled(View)`
  background: ${COLORS.eggWhite};
`;

const ToggleRow = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  width: 100%;
  align-items: center;
`;

const ToggleText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  color: ${COLORS.charcoal};
  font-size: 16px;
  line-height: 20px;
`;
