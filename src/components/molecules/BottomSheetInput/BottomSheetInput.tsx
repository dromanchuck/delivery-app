import React, { memo, forwardRef } from 'react';

import { Input as InputComponent, AutoCapitalizeType } from 'atoms';
import { COLORS } from 'core/constants';

interface IProps {
  label: string;
  value?: string;
  secureTextEntry?: boolean;
  maxLength?: number;
  keyboardType?:
    | 'default'
    | 'email-address'
    | 'numeric'
    | 'phone-pad'
    | 'visible-password'
    | 'ascii-capable'
    | 'numbers-and-punctuation'
    | 'url'
    | 'number-pad'
    | 'name-phone-pad'
    | 'decimal-pad'
    | 'twitter'
    | 'web-search'
    | undefined;
  onChangeHandler: (text: string) => void;
  onFocus?: () => void;
  maskFormat?: string;
  maskType?: string;
  autoCapitalize?: AutoCapitalizeType;
  autoFocus?: boolean;
  labelPostFix?: string;
}

export const BottomSheetInput = memo(
  forwardRef(
    (
      {
        value,
        label,
        onChangeHandler,
        secureTextEntry,
        maxLength,
        onFocus,
        keyboardType,
        maskFormat,
        maskType,
        autoCapitalize,
        autoFocus,
        labelPostFix,
      }: IProps,
      ref,
    ) => {
      return (
        <InputComponent
          ref={ref}
          value={value}
          label={label}
          onChangeHandler={onChangeHandler}
          inputColor={COLORS.charcoal}
          activeLabelColor={COLORS.charcoalLight}
          labelColor={COLORS.charcoalLight}
          borderColor={COLORS.charcoal}
          activeBorderColor={COLORS.charcoal}
          inputStyle={{ fontSize: 18, paddingRight: 0 }}
          secureTextEntry={secureTextEntry}
          maxLength={maxLength}
          autoCapitalize={autoCapitalize || AutoCapitalizeType.none}
          onFocus={onFocus}
          keyboardType={keyboardType}
          maskFormat={maskFormat}
          maskType={maskType}
          autoFocus={autoFocus}
          labelPostFix={labelPostFix}
        />
      );
    },
    (prevProps, nextProps) => {
      return prevProps.value === nextProps.value;
    },
  ),
);
