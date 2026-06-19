import React, { useLayoutEffect, useMemo } from 'react';
import { View } from 'react-native';
import Animated, { EasingNode } from 'react-native-reanimated';
import styled from 'styled-components';

import { COLORS } from 'core/constants';

interface IProps {
  color?: string;
}

export const Loader = ({ color = COLORS.eggWhite }: IProps) => {
  const dotsOpacities = useMemo(() => [1, 2, 3].map(() => new Animated.Value(0)), []);

  const animationState = {
    targetOpacity: 1,
    shouldAnimate: true,
  };

  const animateDots = (whichDot: number) => {
    if (!animationState.shouldAnimate) return;

    if (whichDot >= dotsOpacities.length) {
      whichDot = 0;
      let min = 0;
      animationState.targetOpacity = animationState.targetOpacity == min ? 1 : min;
    }

    let nextDot = whichDot + 1;

    Animated.timing(dotsOpacities[whichDot], {
      toValue: animationState.targetOpacity,
      duration: 200,
      easing: EasingNode.linear,
    }).start(animateDots.bind(this, nextDot));
  };

  useLayoutEffect(() => {
    animateDots(0);
  }, []);

  return (
    <Wrapper>
      {dotsOpacities.map((opacity, index) => (
        <Animated.View
          key={index}
          style={{
            opacity,
            height: 10,
            width: 10,
            marginLeft: 6,
            marginRight: 6,
            backgroundColor: color,
            borderRadius: 5,
          }}
        />
      ))}
    </Wrapper>
  );
};

const Wrapper = styled(View)`
  flex-direction: row;
`;
