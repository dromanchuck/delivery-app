import React, { useEffect, useMemo } from 'react';
import styled from 'styled-components';
import { View, Animated, Easing } from 'react-native';

import ReAnimated, {
  useValue,
  interpolateNode,
  Node,
  Extrapolate,
  useCode,
  set,
  cond,
  greaterThan,
  block,
} from 'react-native-reanimated';

import { EIconsNames, Icon } from 'atoms';
import { COLORS } from 'core/constants';
import { withTransition } from 'helpers/animations';

import { Layer } from './Layer';
import { layers, width, scale, height, circleBottomOffsetRation, ratio } from './constants';
import { EcoGameCircleProgress } from '../EcoGameCircleProgress';

interface IProps {
  value: number;
  scrollY: Node<number>;
}

export const EcoGameHeader = ({ value, scrollY }: IProps) => {
  const progressValue = useMemo(() => new Animated.Value(0), []);

  const progress = useValue(value);
  const opacity25 = useValue(0);
  const opacity50 = useValue(0);
  const opacity75 = useValue(0);
  const opacity100 = useValue(0);

  const translateY = interpolateNode(scrollY, {
    inputRange: [0, 115],
    outputRange: [0, 85],
    extrapolate: Extrapolate.CLAMP,
  });

  const circleScale = interpolateNode(scrollY, {
    inputRange: [0, 115],
    outputRange: [1, 0.86],
    extrapolate: Extrapolate.CLAMP,
  });

  useCode(
    () =>
      block([
        cond(greaterThan(value, 0.75), set(opacity100, 1), set(opacity100, 0)),
        cond(greaterThan(value, 0.5), set(opacity75, 1), set(opacity75, 0)),
        cond(greaterThan(value, 0.25), set(opacity50, 1), set(opacity50, 0)),
        cond(greaterThan(value, 0), set(opacity25, 1), set(opacity25, 0)),
        set(progress, value),
      ]),
    [value, opacity100, progress],
  );

  useEffect(() => {
    Animated.timing(progressValue, {
      toValue: value,
      duration: 200,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start();
  }, [progressValue, value]);

  const opacity25Transition = withTransition(opacity25);
  const opacity50Transition = withTransition(opacity50);
  const opacity75Transition = withTransition(opacity75);
  const opacity100Transition = withTransition(opacity100);

  const opacities = [opacity25Transition, opacity50Transition, opacity75Transition, opacity100Transition];

  return (
    <Container>
      <Icon name={EIconsNames.ecoGameBackground} height={'100%'} width={'100%'} />
      {layers.map((item, index) => (
        <Layer {...item} opacity={opacities[index]} />
      ))}

      <CircleLayer scale={scale} style={{ transform: [{ translateY }, { scale: circleScale }] }}>
        <EcoGameCircleProgress scale={scale} animatedValue={progressValue} />
      </CircleLayer>
    </Container>
  );
};

const Container = styled(View)`
  width: ${width};
  height: ${width * ratio};
  background-color: ${COLORS.green};
`;

const CircleLayer = styled(ReAnimated.View)<{ scale: number }>`
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  justify-content: flex-end;
  align-items: center;
  padding-bottom: ${({ scale }) => scale * height * circleBottomOffsetRation};
`;
