import React, { ReactNode } from 'react';
import styled from 'styled-components';
import { View, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FadeTransition, RectButton } from 'atoms';
import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

interface IProps {
  title: string;
  isVisible: boolean;
  height?: number;
  rightText?: string | ReactNode;
  leftText?: string;
  pickBottom?: boolean;
  onPress: () => void;
}

const DEFAULT_HEIGHT = 50;

export const BottomIndicator = ({ onPress, leftText, rightText, title, isVisible, pickBottom = true }: IProps) => {
  const insets = useSafeAreaInsets();

  return isVisible ? (
    <Transition
      pickBottom={pickBottom}
      type={'slide-bottom'}
      style={{ height: pickBottom ? DEFAULT_HEIGHT + insets.bottom : DEFAULT_HEIGHT }}>
      <Touchable onPress={onPress} activeOpacity={0.9}>
        <Wrapper>
          {Boolean(leftText) ? <InfoLeft>{leftText}</InfoLeft> : <View />}
          <Title>{title}</Title>
          {Boolean(rightText) ? <InfoRight>{rightText}</InfoRight> : <View />}
        </Wrapper>
      </Touchable>
    </Transition>
  ) : null;
};

const Touchable = styled(RectButton)``;

const Info = styled(Text)`
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 16px;
  line-height: 16px;
  text-transform: capitalize;
  position: absolute;
  padding-top: 16;
`;

const InfoLeft = styled(Info)`
  left: 16;
`;

const InfoRight = styled(Info)`
  right: 16;
`;

const Title = styled(Text)`
  color: ${COLORS.eggWhite};
  font-size: 16px;
  line-height: 24px;
  font-family: ${getFontFamily('WorkSans', 700)};
  text-transform: uppercase;
  padding-top: 11;
`;

const Transition = styled(FadeTransition)<{ pickBottom: boolean }>`
  width: 100%;

  ${({ pickBottom }) =>
    pickBottom
      ? `
    position: absolute;
    bottom: 0;
  `
      : ''}
`;

const Wrapper = styled(View)`
  background: ${COLORS.tabasco};
  width: 100%;
  height: 100%;
  flex-direction: row;
  justify-content: center;
  align-self: center;
  padding: 0 16px;
`;
