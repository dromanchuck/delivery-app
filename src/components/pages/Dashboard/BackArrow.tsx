import React from 'react';
import Svg, { Path } from 'react-native-svg';
import Animated from 'react-native-reanimated';

const AnimatedPath = Animated.createAnimatedComponent(Path);

interface IProps {
  color: Animated.Node<string | number>;
}

export const BackArrow = ({ color }: IProps) => {
  return (
    <Svg width="22" height="23" viewBox="0 0 22 23" fill="none">
      <AnimatedPath d="M12.0002 1.34277L2 11.343L12.0002 21.3433" stroke={color} strokeWidth="2" />
    </Svg>
  );
};
