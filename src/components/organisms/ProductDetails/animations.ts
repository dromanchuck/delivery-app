import Animated from 'react-native-reanimated';

import { headerHeight } from './constants';

export const getAnimatedValues = (scrollY: Animated.Node<number>) => {
  const headerTranslateY = Animated.interpolateNode(scrollY, {
    inputRange: [0, headerHeight / 2],
    outputRange: [-headerHeight, 0],
    extrapolate: Animated.Extrapolate.CLAMP,
  });

  const imageTranslateY = Animated.interpolateNode(scrollY, {
    inputRange: [0, headerHeight],
    outputRange: [0, -headerHeight],
    extrapolate: Animated.Extrapolate.CLAMP,
  });

  const imageScale = Animated.interpolateNode(scrollY, {
    inputRange: [-20, 0],
    outputRange: [1.1, 1],
    extrapolateRight: Animated.Extrapolate.CLAMP,
  });

  return { headerTranslateY, imageTranslateY, imageScale };
};
