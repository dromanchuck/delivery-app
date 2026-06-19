import { COLORS } from 'core/constants';
import React, { useMemo, useEffect, memo } from 'react';
import { Animated, EasingNode, View } from 'react-native';
import styled from 'styled-components';

interface IProps {
  value: number;
  animated?: boolean;
  innerColor?: string;
  outerColor?: string;
}

export const LineProgress = memo(
  ({ value, animated, innerColor = COLORS.eggWhite, outerColor = COLORS.tabasco }: IProps) => {
    const progress = useMemo(() => new Animated.Value(animated ? 0 : value), [animated, value]);

    useEffect(() => {
      if (animated) {
        Animated.timing(progress, {
          toValue: value,
          duration: 300,
          easing: EasingNode.inOut(EasingNode.ease),
        }).start();
      }
    }, [animated, progress, value]);

    return (
      <Container innerColor={innerColor}>
        <Progress style={{ flex: progress }} outerColor={outerColor} />
      </Container>
    );
  },
);

const Container = styled(View)<{ innerColor: string }>`
  height: 2;
  background-color: ${({ innerColor }) => innerColor};
  flex-direction: row;
`;

const Progress = styled(Animated.View)<{ outerColor: string }>`
  height: 100%;
  background-color: ${({ outerColor }) => outerColor};
`;
