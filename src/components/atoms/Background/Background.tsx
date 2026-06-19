import React from 'react';
import styled from 'styled-components';

import Animated from 'react-native-reanimated';

import { SCREEN_HEIGHT } from 'services/PlatformService';

interface IProps extends IBackground {}

interface IBackground {
  animatedValue: Animated.Node<number>;
  onPress?: () => boolean;
  zIndex?: number;
}

export const Background = ({ onPress, animatedValue, zIndex = 0 }: IProps) => {
  return <BackgroundComponent onPress={onPress} animatedValue={animatedValue} zIndex={zIndex} />;
};

const BackgroundComponent = ({ onPress, animatedValue, zIndex }: IBackground) => {
  return (
    <Wrapper
      zIndex={zIndex}
      onStartShouldSetResponder={onPress}
      style={{
        transform: [
          {
            translateY: Animated.interpolateNode(animatedValue, {
              inputRange: [0, 0.99, 1],
              outputRange: [0, 0, SCREEN_HEIGHT],
              extrapolate: Animated.Extrapolate.CLAMP,
            }),
          },
        ],
        opacity: Animated.interpolateNode(animatedValue, {
          inputRange: [0, 1],
          outputRange: [1, 0],
          extrapolate: Animated.Extrapolate.CLAMP,
        }),
      }}
    />
  );
};

const Wrapper = styled(Animated.View)<{ zIndex: number }>`
  position: absolute;
  background: rgba(36, 31, 33, 0.4);
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  ${({ zIndex }) =>
    Boolean(zIndex) &&
    `zIndex: ${zIndex};
  `}
`;
