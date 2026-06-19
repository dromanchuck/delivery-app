import React, { ReactNode } from 'react';
import styled from 'styled-components';
import Animated from 'react-native-reanimated';
import { View, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { BorderlessButton } from 'react-native-gesture-handler';

import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

export interface IHeader {
  children?: React.ReactNode;
  rightButton?: ReactNode;
  scrollY?: Animated.Node<number>;
  text?: string;
  containerStyle?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle> | { color: Animated.Node<string | number> };
  borderColor?: string;
  transparent?: boolean;
  onPress?: () => void;
}

export const Header = ({
  children,
  text = '',
  rightButton,
  containerStyle,
  titleStyle,
  borderColor,
  transparent = false,
  scrollY,
  onPress,
}: IHeader) => {
  const opacity = scrollY
    ? Animated.interpolateNode(scrollY, {
        inputRange: [0, 10],
        outputRange: [0, 1],
        extrapolate: Animated.Extrapolate.CLAMP,
      })
    : 0;

  return (
    <>
      <HeaderContainer style={containerStyle} transparent={transparent}>
        <HeaderText style={titleStyle} numberOfLines={1}>
          {text}
        </HeaderText>
        <BackButton>
          <Touchable activeOpacity={0.7} onPress={onPress}>
            {children}
          </Touchable>
        </BackButton>
        {rightButton && <RightButton>{rightButton}</RightButton>}
      </HeaderContainer>
      <Border style={{ opacity }} background={borderColor} />
    </>
  );
};

const HeaderContainer = styled(View)<{ transparent: boolean }>`
  flex-direction: row;
  padding: 16px;
  justify-content: center;
  align-items: center;
  ${({ transparent }) => !transparent && `background-color: ${COLORS.tabasco};`}
  width: 100%;
  z-index: 11;
  position: relative;
`;

const HeaderText = styled(Animated.Text)`
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  width: 200;
  text-align: center;
  color: ${COLORS.eggWhite};
  font-size: 18px;
  line-height: 24px;
`;

const BackButton = styled(View)`
  position: absolute;
  height: 48px;
  padding-right: 30;
  align-items: center;
  justify-content: center;
  left: 16;
`;

const Touchable = styled(BorderlessButton)`
  height: 48px;
  padding-right: 30;
  align-items: center;
  justify-content: center;
`;

const RightButton = styled(View)`
  position: absolute;
  height: 48px;
  right: 16;
  align-items: center;
  justify-content: center;
`;

const Border = styled(Animated.View)<{ background?: string }>`
  width: 100%;
  height: 1px;
  background: ${({ background }) => (background ? background : COLORS.tabascoDark)};
  opacity: 0;
`;
