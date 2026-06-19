import React from 'react';
import Animated from 'react-native-reanimated';

import { Label } from './Label';

export const TabLabel = (category: string, isFavorites: boolean, animatedColor?: Animated.Node<string | number>) => ({
  focused,
  color,
}: {
  color: string;
  focused: boolean;
}) => {
  return (
    <Label
      isFavorites={isFavorites}
      category={category}
      focused={focused}
      color={color}
      animatedColor={animatedColor}
    />
  );
};
