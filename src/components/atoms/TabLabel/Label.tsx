import React, { memo } from 'react';
import styled from 'styled-components';
import Animated from 'react-native-reanimated';

import { HeartBorder } from './HeartBorder';
import { getFontFamily } from 'services/FontService';

interface IProps {
  isFavorites: boolean;
  focused: boolean;
  color: string;
  category: string;
  animatedColor?: Animated.Node<string | number>;
  onLayout?: (width: number) => void;
}

export const Label = memo(({ isFavorites, color, category, onLayout, animatedColor, focused }: IProps) => {
  const onLayoutHandler = onLayout
    ? ({
        nativeEvent: {
          layout: { width },
        },
      }) => onLayout(width)
    : undefined;

  return isFavorites ? (
    <Heart key={category} color={color} width={15} height={18} onLayout={onLayoutHandler} />
  ) : (
    <LabelText key={category} style={{ color: focused ? animatedColor || color : color }} onLayout={onLayoutHandler}>
      {category}
    </LabelText>
  );
});

const LabelText = styled(Animated.Text)`
  font-size: 18;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  padding-top: 1;
  line-height: 20px;
  padding-left: 5;
  padding-right: 5;
`;

const Heart = styled(HeartBorder)`
  height: 30px;
  width: 30px;
`;
