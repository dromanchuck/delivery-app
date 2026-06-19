import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import HalfCircle from './HalfCircle';
import { PI } from './constants';
import { COLORS } from 'core/constants';

interface IProps {
  progress: Animated.Node<number>;
  bg: string;
  fg: string;
  radius: number;
}
const { interpolateNode, lessThan, multiply, Extrapolate } = Animated;

export const Circle = memo(({ progress, bg, fg, radius }: IProps) => {
  const theta = multiply(progress, 2 * PI);
  const opacity = lessThan(theta, PI);

  const rotate = interpolateNode(theta, {
    inputRange: [PI, 2 * PI],
    outputRange: [0, PI],
    extrapolate: Extrapolate.CLAMP,
  });

  return (
    <>
      <View style={{ zIndex: 1, backgroundColor: COLORS.tabasco }}>
        <HalfCircle radius={radius} color={fg} />
        <Animated.View
          style={{
            ...StyleSheet.absoluteFillObject,
            transform: [{ translateY: radius / 2 }, { rotate: theta }, { translateY: -radius / 2 }],
            opacity,
          }}>
          <HalfCircle radius={radius} color={bg} />
        </Animated.View>
      </View>
      <View style={{ transform: [{ rotate: '180deg' }], backgroundColor: COLORS.green }}>
        <HalfCircle radius={radius} color={fg} />
        <Animated.View
          style={{
            ...StyleSheet.absoluteFillObject,
            transform: [{ translateY: radius / 2 }, { rotate: rotate }, { translateY: -radius / 2 }],
          }}>
          <HalfCircle radius={radius} color={bg} />
        </Animated.View>
      </View>
    </>
  );
});
