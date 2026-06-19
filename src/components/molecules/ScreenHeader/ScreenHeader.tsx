import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import styled from 'styled-components';
import Animated from 'react-native-reanimated';
import { StyleProp, ViewStyle } from 'react-native';

import { Header, IHeader } from 'atoms';
import { COLORS } from 'core/constants';

interface IProps extends IHeader {
  style?: StyleProp<ViewStyle>;
  translateY?: Animated.Node<number>;
  background?: string;
}

export const ScreenHeader = ({ style, background, ...rest }: IProps) => {
  const insets = useSafeAreaInsets();

  return (
    <Wrapper style={[{ paddingTop: insets.top }, style]} background={background}>
      <Header {...rest} transparent />
    </Wrapper>
  );
};

const Wrapper = styled(Animated.View)<{ background?: string }>`
  background: ${({ background }) => background || COLORS.tabasco};
  z-index: 100;
  width: 100%;
`;
