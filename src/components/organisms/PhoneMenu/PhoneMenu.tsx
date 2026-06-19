import React, { useCallback, useState, useRef, forwardRef, useImperativeHandle } from 'react';
import styled from 'styled-components';

import { View, StyleSheet, Keyboard, TextInput, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import BottomSheet from 'reanimated-bottom-sheet';
import { useDispatch, useSelector } from 'react-redux';

import { Input, Button, EButtonTheme, FollowKeyboardElement } from 'atoms';
import { BottomSheetHeader } from 'molecules';

import { useBottomSheet, useRemotePromise } from 'hooks';
import { validatePhone } from 'helpers';
import { COLORS } from 'core/constants';
import { getProfile } from 'core/selectors';
import { updateAccountAction } from 'core';

export const PhoneMenu = forwardRef(({}, refObj) => {
  const { t } = useTranslation('cart');
  const { t: tProfile } = useTranslation('editProfile');
  const { phone_number, ...rest } = useSelector(getProfile);
  const dispatch = useDispatch();
  const inputRef = useRef<TextInput>(null);
  const [TransitionEnd, resolve] = useRemotePromise();

  useImperativeHandle(refObj, () => ({ show }));
  const { hide, background, callbackNode, ref, show } = useBottomSheet();

  const [phoneState, setPhoneState] = useState(phone_number);
  const isPhoneValid = validatePhone(phoneState);
  const updatePhone = (text: string) => setPhoneState(text.replace(/[^0-9+]/g, ''));

  const onAddCommentPress = useCallback(async () => {
    if (!isPhoneValid) {
      inputRef.current?.focus();

      Alert.alert(tProfile('Phone must be at least 5 symbols'));

      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      return;
    }

    hide();
    await TransitionEnd();

    dispatch(updateAccountAction({ phone_number: phoneState, ...rest }));
  }, [phoneState, dispatch, rest]);

  const renderContent = () => {
    return (
      <PhoneMenuContainer>
        <InputContainer>
          <Input
            ref={inputRef}
            value={phoneState}
            label={tProfile('Phone number')}
            onChangeHandler={updatePhone}
            labelColor={COLORS.charcoalLight}
            activeLabelColor={COLORS.charcoalLight}
            inputColor={COLORS.charcoal}
            borderColor={COLORS.charcoal}
            keyboardType={'numbers-and-punctuation'}
          />
        </InputContainer>

        <Button
          containerStyle={styles.button}
          text={t('Add phone number')}
          onPress={onAddCommentPress}
          theme={EButtonTheme.red}
        />
      </PhoneMenuContainer>
    );
  };

  const renderHeader = useCallback(() => <BottomSheetHeader text={tProfile('Phone number')} onPress={hide} />, [hide]);

  return (
    <StyledFollowKeyboardElement>
      {background}
      <BottomSheet
        callbackNode={callbackNode}
        renderHeader={renderHeader}
        renderContent={renderContent}
        snapPoints={[-10, 260]}
        ref={ref}
        initialSnap={0}
        onOpenStart={() => {
          inputRef.current?.focus();
          setPhoneState(phone_number);
        }}
        onCloseEnd={() => {
          resolve();
          Keyboard.dismiss();
        }}
      />
    </StyledFollowKeyboardElement>
  );
});

const PhoneMenuContainer = styled(View)`
  background-color: #eee8d8;
  padding: 12px 0;
  height: 100%;
`;

const StyledFollowKeyboardElement = styled(FollowKeyboardElement)`
  flex: 1;
`;

const InputContainer = styled(View)`
  margin-top: 24px;
  padding: 0 16px;
  max-height: 100px;
`;

const styles = StyleSheet.create({
  button: { width: undefined, marginHorizontal: 16, marginTop: 24 },
});
