import React, { useState, useEffect, memo, ReactNode, forwardRef } from 'react';

import {
  TextInput,
  View,
  TouchableOpacity,
  StyleProp,
  TextStyle,
  NativeSyntheticEvent,
  TextInputEndEditingEventData,
  TextInputProps,
} from 'react-native';

import styled from 'styled-components';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { widthPercentageToDP } from 'react-native-responsive-screen';
import { TextInputMask } from 'react-native-masked-text';

import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

import { Icon, EIconsNames } from '../Icon';

export enum AutoCapitalizeType {
  none = 'none',
  sentences = 'sentences',
  words = 'words',
  characters = 'characters',
}

interface IProps extends TextInputProps {
  label: string;
  labelColor?: string;
  inputColor?: string;
  isValid?: boolean;
  secureTextEntry?: boolean;
  inputStyle?: Object;
  activeLabelColor?: string;
  borderColor?: string;
  activeBorderColor?: string;
  children?: ReactNode;
  autoCapitalize?: AutoCapitalizeType;
  onIconPress?: () => void;
  onChangeHandler: (text: string) => void;
  onFocus?: () => void;
  editable?: boolean;
  withCheck?: boolean;
  maskFormat?: string;
  maskType?: string;
  onSubmitEditing?: (e: NativeSyntheticEvent<TextInputEndEditingEventData>) => void;
  labelPostFix?: string;
}

export const Input = memo(
  forwardRef(
    (
      {
        secureTextEntry,
        value,
        label,
        isValid = false,
        inputColor,
        labelColor,
        inputStyle,
        activeLabelColor,
        activeBorderColor,
        borderColor = '#fff',
        children,
        maxLength,
        autoCapitalize,
        editable = true,
        autoFocus = false,
        withCheck = false,
        keyboardType,
        maskType,
        maskFormat,
        multiline,
        labelPostFix,
        onChangeHandler,
        onIconPress,
        onSubmitEditing,
        onFocus,
      }: IProps,
      ref,
    ) => {
      const [inFocus, setFocus] = useState(autoFocus);

      const translateY = useSharedValue(0);
      const isEmpty = !value;

      const isShifted = inFocus || !isEmpty;

      useEffect(() => {
        if (isShifted) {
          translateY.value = multiline ? -50 : -30;
        } else {
          translateY.value = 0;
        }
      }, [isShifted, multiline]);

      const onFocusHandler = () => {
        setFocus(true);

        if (onFocus) {
          onFocus();
        }
      };

      const style = [
        { paddingVertical: 0, paddingHorizontal: 0, ...inputStyle },
        multiline && isShifted && { paddingTop: 20 },
      ] as StyleProp<TextStyle>;

      const labelStyle = useAnimatedStyle(() => {
        return {
          transform: [{ translateY: withTiming(translateY.value) }],
        };
      }, [translateY]);

      return (
        <InputWrapper>
          <StyledText style={labelStyle} inFocus={inFocus} labelColor={labelColor} activeLabelColor={activeLabelColor}>
            {label}
            {labelPostFix ? <LabelPostfix>-{labelPostFix}</LabelPostfix> : null}
          </StyledText>
          {maskType ? (
            <MaskedInput
              ref={ref}
              type={maskType}
              options={{ format: maskFormat }}
              editable={editable}
              secureTextEntry={secureTextEntry}
              inFocus={inFocus}
              value={value}
              onChangeText={onChangeHandler}
              onFocus={onFocusHandler}
              onBlur={() => setFocus(false)}
              inputColor={inputColor}
              labelColor={labelColor}
              style={style}
              borderColor={borderColor}
              activeBorderColor={activeBorderColor}
              maxLength={maxLength}
              autoCompleteType={'off'}
              autoCapitalize={autoCapitalize}
              autoCorrect={false}
              autoFocus={autoFocus}
              withCheck={withCheck}
              keyboardType={keyboardType}
              onSubmitEditing={onSubmitEditing}
            />
          ) : (
            <InputText
              ref={ref}
              editable={editable}
              secureTextEntry={secureTextEntry}
              inFocus={inFocus}
              value={value}
              onChangeText={onChangeHandler}
              onFocus={onFocusHandler}
              onBlur={() => setFocus(false)}
              inputColor={inputColor}
              labelColor={labelColor}
              style={style}
              borderColor={borderColor}
              activeBorderColor={activeBorderColor}
              maxLength={maxLength}
              autoCompleteType={'off'}
              autoCapitalize={autoCapitalize}
              autoCorrect={false}
              autoFocus={autoFocus}
              withCheck={withCheck}
              keyboardType={keyboardType}
              multiline={multiline}
              onSubmitEditing={onSubmitEditing}
              contextMenuHidden={false}
              textContentType="none"
            />
          )}
          {isValid && (
            <IconWrapper>
              <Icon name={EIconsNames.checked} width={15} height={15} />
            </IconWrapper>
          )}
          {children && (
            <IconTouchableWrapper>
              <TouchableOpacity onPress={onIconPress}>{children}</TouchableOpacity>
            </IconTouchableWrapper>
          )}
        </InputWrapper>
      );
    },
  ),
);

interface IInputText {
  inFocus: boolean;
  labelColor?: string;
  inputColor?: string;
  activeLabelColor?: string;
  borderColor?: string;
  activeBorderColor?: string;
  withCheck?: boolean;
  multiline?: boolean;
}

const InputWrapper = styled(View)`
  flex-direction: row;
  position: relative;
`;

const InputText = styled(TextInput)<IInputText>`
  width: 100%;
  border-bottom-width: 1;
  border-bottom-color: ${({ borderColor }) => borderColor || '#fff'};
  color: ${({ inputColor }) => inputColor || `#fff`};
  font-size: 18px;
  line-height: 20px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-style: normal;
  padding-right: 30;
  padding-top: 24;
  padding-bottom: 8
    ${({ inFocus, activeBorderColor, borderColor }) =>
      inFocus &&
      `
    border-bottom-color: ${inFocus ? activeBorderColor : borderColor};
  `};
  ${({ multiline }) =>
    multiline
      ? `
    min-height: 47;
    max-height: 300px;
  `
      : `height: 64px`};
`;

const MaskedInput = styled(TextInputMask)<IInputText>`
  width: 100%;
  border-bottom-width: 1;
  height: 64;
  border-bottom-color: ${({ borderColor }) => borderColor || '#fff'};
  color: ${({ inputColor }) => inputColor || `#fff`};
  font-size: 20;
  font-family: ${getFontFamily('display')};
  padding-right: 30;
  padding-top: 15;

  ${({ inFocus, activeBorderColor, borderColor }) =>
    inFocus &&
    `
    border-bottom-color: ${inFocus ? activeBorderColor : borderColor};
  `};
`;

const StyledText = styled(Animated.Text)<IInputText>`
  font-size: ${widthPercentageToDP(3)};
  display: flex;
  align-items: center;
  text-align: center;
  font-size: 16px;
  line-height: 20px;
  color: ${({ labelColor }) => labelColor || `#fff`};
  position: absolute;
  text-transform: uppercase;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  top: 30px;

  ${({ inFocus, labelColor, activeLabelColor }) =>
    `
      color: ${inFocus ? activeLabelColor : labelColor};
  `}
`;

const IconWrapper = styled(View)`
  align-items: center;
  justify-content: center;
  width: 30;
  height: 30;
  position: absolute;
  right: 0;
  top: 22;
`;

const IconTouchableWrapper = styled(View)`
  align-items: center;
  justify-content: center;
  position: absolute;
  right: 0;
  top: 0;
`;

const LabelPostfix = styled(Animated.Text)`
  font-size: 16px;
  line-height: 20px;
  font-family: ${getFontFamily('Alegreya', 400)};
  color: ${COLORS.charcoalLight};
  text-transform: capitalize;
  margin-left: 2;
`;
