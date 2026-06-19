import React, { ReactChild, useMemo } from 'react';
import { StyleSheet, View, Text, ViewStyle, StyleProp, Animated } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import styled from 'styled-components';

import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const { PI } = Math;

interface IProps {
  animatedValue: Animated.Value;
  value?: number;
  size?: number;
  innerColor?: string;
  outerColor?: string;
  strokeWidth?: number;
  containerStyle?: StyleProp<ViewStyle>;
  children?: ReactChild;
}

const { multiply } = Animated;

export const CircleProgress = ({
  value,
  size = 40,
  innerColor = COLORS.eggWhite,
  outerColor = COLORS.tabasco,
  strokeWidth = 2,
  animatedValue,
  containerStyle,
  children,
}: IProps) => {
  const r = (size - strokeWidth) / 2;
  const cx = size / 2;
  const cy = cx;

  const progress = useMemo(() => animatedValue || new Animated.Value(!value ? 0 : value), [animatedValue, value]);
  const circumference = r * 2 * PI;

  const α = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [PI * 2, 0],
  });

  const strokeDashoffset = multiply(α, r);

  return (
    <View style={[{ width: size + 2, height: size + 2 }, containerStyle]}>
      <TextContainer>{children || (value ? <StyledText>{Math.round(value * 100)}</StyledText> : null)}</TextContainer>
      <Svg width={size} height={size} style={styles.container}>
        <Circle
          stroke={innerColor}
          fill="none"
          {...{
            strokeWidth,
            cx,
            cy,
            r,
          }}
        />

        <AnimatedCircle
          stroke={outerColor}
          fill="none"
          strokeDasharray={`${circumference}, ${circumference}`}
          {...{
            strokeDashoffset,
            strokeWidth,
            cx,
            cy,
            r,
          }}
        />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    transform: [{ rotateZ: '270deg' }],
  },
});

const TextContainer = styled(View)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  justify-content: center;
  align-items: center;
`;

const StyledText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  font-size: 16px;
  line-height: 20px;
  color: ${COLORS.eggWhite};
`;
