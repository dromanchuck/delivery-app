import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { View, Animated, Text } from 'react-native';

import { COLORS } from 'core/constants';
import { CircleProgress } from 'atoms';
import { getFontFamily } from 'services/FontService';
import { isIOS } from 'services/PlatformService';

interface IProps {
  animatedValue: Animated.Value;
  scale: number;
  isSmall?: boolean;
}

const getMarginRight = (text: string, isSmall: boolean) => {
  if (text === '100') {
    return isSmall ? 5 : 10;
  }
  if (Number(text) < 10) {
    return isIOS ? 17 : 22;
  }

  return isSmall ? 8 : 13;
};

export const EcoGameCircleProgress = ({ animatedValue, scale, isSmall = false }: IProps) => {
  const diameter = 48;
  const [text, setText] = useState(String(Math.floor(animatedValue._value ? animatedValue._value * 100 : 0)));

  useEffect(() => {
    let id = animatedValue.addListener(({ value }) => {
      setText(String(Math.ceil(value * 100)));
    });

    return () => {
      animatedValue.removeListener(id);
    };
  }, [animatedValue]);

  const styleForText = isSmall ? styles.textSmall : styles.text;
  const marginRight = getMarginRight(text, isSmall);

  return (
    <Container
      style={
        isSmall
          ? {
              transform: [{ scale: scale }],
              width: diameter,
              height: diameter,
              borderRadius: diameter,
              backgroundColor: '#12632b',
            }
          : { transform: [{ scale: scale }] }
      }>
      <CircleProgress
        innerColor={isSmall ? '#45965e' : '#12632b'}
        outerColor={COLORS.saffron}
        size={isSmall ? diameter : 120}
        strokeWidth={isSmall ? 3 : 17}
        animatedValue={animatedValue}
        containerStyle={isSmall ? styles.circleSmall : styles.circle}>
        <InnerCircle style={isSmall ? { width: diameter, height: diameter, borderRadius: diameter } : null}>
          <ProgressText style={{ marginRight: marginRight, ...styleForText }}>{`${text || '0'}%`}</ProgressText>
        </InnerCircle>
      </CircleProgress>
    </Container>
  );
};

const Container = styled(View)`
  width: 133px;
  height: 133px;
  border-radius: 133px;
  background-color: ${COLORS.green};
  border: 2px solid #12632b;
  justify-content: center;
  align-items: center;
`;

const InnerCircle = styled(View)`
  width: 86px;
  height: 86px;
  border-radius: 86px;
  border: 2px solid #12632b;
  background-color: transparent;
  justify-content: center;
`;

const ProgressText = styled(Text)`
  font-family: ${getFontFamily('WorkSans')};
  font-weight: 700;
  font-size: 24px;
  line-height: 36px;
  color: ${COLORS.eggWhite};
  margin-left: auto;
`;

const styles = {
  circle: {
    width: 124,
    height: 124,
    borderWidth: 2,
    borderRadius: 124,
    borderColor: '#12632b',
  },
  circleSmall: {
    width: 48,
    height: 48,
    borderWidth: 0,
    borderRadius: 48,
    borderColor: '#12632b',
  },
  text: {
    fontSize: 24,
    lineHeight: 36,
  },
  textSmall: {
    fontSize: 12,
    lineHeight: 16,
  },
};
