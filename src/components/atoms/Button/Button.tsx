import React, { ReactNode } from 'react';
import styled from 'styled-components';
import { Text, StyleProp, TextStyle, ActivityIndicator, View, ViewStyle } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

import { TouchableOpacity } from '../TouchableOpacity';
import { EIconsNames } from 'atoms';
import { getFontFamily } from 'services/FontService';
import { Loader } from './Loader';
import { COLORS } from 'core/constants';

interface IProps extends IButton {
  text: string | ReactNode;
  icon?: EIconsNames;
  children?: ReactNode;
  style?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  isLoading?: boolean;
  onPress: () => void;
}

interface IButton {
  borderWidth?: number;
  disabled?: boolean;
  width?: number;
  height?: number;
  iconBg?: string;
  loading?: boolean;
  isFullWidth?: boolean;
  theme?: EButtonTheme;
}

export enum EButtonTheme {
  yellow = 'yellow',
  green = 'green',
  greenWithEggWhite = 'greenWithEggWhite',
  border = 'border',
  red = 'red',
  black = 'black',
  redLight = 'redLight',
}

export const Button = ({
  children,
  text,
  borderWidth = 2,
  onPress,
  disabled = false,
  width = 94,
  height = 48,
  style,
  containerStyle,
  loading,
  isFullWidth = false,
  theme = EButtonTheme.black,
  isLoading = false,
}: IProps) => (
  <ButtonStyled
    onPress={!disabled ? (!isLoading ? onPress : () => {}) : () => {}}
    activeOpacity={0.8}
    theme={theme}
    borderWidth={borderWidth}
    width={width}
    disabled={disabled}
    height={height}
    isFullWidth={isFullWidth}
    style={containerStyle}>
    {children}
    {isLoading ? (
      <Loader color={theme === EButtonTheme.yellow ? COLORS.charcoal : COLORS.eggWhite} />
    ) : (
      <ButtonText loading={loading} disabled={disabled || Boolean(loading)} style={style} theme={theme}>
        {text}
      </ButtonText>
    )}
    {loading && (
      <IndicatorContainer>
        <ActivityIndicator size="small" />
      </IndicatorContainer>
    )}
  </ButtonStyled>
);

const themeSettings = {
  yellow: {
    background: COLORS.saffron,
    color: COLORS.charcoal,
    borderColor: COLORS.saffron,
  },
  green: {
    background: COLORS.green,
    color: COLORS.eggWhite,
    borderColor: COLORS.green,
  },
  greenWithEggWhite: {
    background: COLORS.green,
    color: COLORS.eggWhite,
    borderColor: COLORS.green,
  },
  border: {
    background: '#EEE8D8',
    color: '#241F21',
    borderColor: '#241F21',
    borderWidth: 1,
  },
  red: {
    background: COLORS.tabasco,
    color: COLORS.eggWhite,
    borderColor: COLORS.tabasco,
  },
  black: {
    background: COLORS.charcoal,
    color: '#EEE8D8',
    borderColor: COLORS.charcoal,
  },
  redLight: {
    background: COLORS.tabasco,
    color: COLORS.eggWhite,
    borderColor: COLORS.tabasco,
  },
};

const disabledThemeSettings = {
  yellow: {
    background: '#F1F1F1',
    color: '#B2B2B2',
    borderColor: '#F1F1F1',
  },
  green: {
    background: '#B2E0B1',
    color: '#FFFFFF',
    borderColor: '#B2E0B1',
  },
  border: {
    background: '#FFFFFF',
    color: '#B2B2B2',
    borderColor: '#E1E1E1',
  },
  red: {
    background: COLORS.charcoalLight,
    color: COLORS.charcoalMedium,
    borderColor: COLORS.charcoalLight,
  },
  black: {
    background: COLORS.charcoal,
    color: '#EEE8D8',
    borderColor: COLORS.charcoal,
  },
  redLight: {
    background: COLORS.divider,
    color: COLORS.eggWhite,
    borderColor: COLORS.divider,
  },
};

const generateTheme = (theme: EButtonTheme, disabled: boolean = false) => {
  return disabled ? disabledThemeSettings[theme] : themeSettings[theme];
};

const ButtonStyled = styled(TouchableOpacity)<IButton>`
  position: relative;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  border-width: ${({ borderWidth }) => borderWidth};
  height: ${({ height }) => height};

  background-color: ${({ theme, disabled }) => generateTheme(theme, disabled).background};
  border-color: ${({ theme, disabled }) => generateTheme(theme, disabled).borderColor};

  ${({ isFullWidth }) =>
    isFullWidth &&
    `
      width: 100%;
  `}

  ${({ width, isFullWidth }) => width && !isFullWidth && `width: ${wp(width)}`}
`;

interface IText {
  disabled: boolean;
  upperCase?: boolean;
  loading?: boolean;
}

const ButtonText = styled(Text)<IText>`
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  font-family: ${getFontFamily('WorkSans')};
  opacity: ${({ loading }) => (loading ? 0 : 1)};
  color: ${({ theme, disabled }) => generateTheme(theme, disabled).color};
`;

const IndicatorContainer = styled(View)`
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  justify-content: center;
  align-items: center;
`;
