import React, { useState } from 'react';
import styled from 'styled-components';

import { View, TouchableWithoutFeedback, Animated, EasingNode } from 'react-native';

import { Star } from 'atoms/Star';
import { COLORS } from 'core/constants';

interface IRating {
  padding?: number;
}

interface IProps extends IRating {
  starWidth: number;
  starHeight: number;
  rating: number;
  readOnly: boolean;
  onPress?: (index: number) => void;
}

export const Rating = ({ starWidth, starHeight, rating, onPress, readOnly }: IProps) => {
  const stars = [1, 2, 3, 4, 5];

  const [animation] = useState(new Animated.Value(1));

  const animate = () => {
    Animated.timing(animation, {
      toValue: 2,
      duration: 400,
      easing: EasingNode.ease,
      useNativeDriver: true,
    }).start(() => {
      animation.setValue(1);
    });
  };

  const animateScale = animation.interpolate({
    inputRange: [1, 1.5, 2],
    outputRange: [1, 1.4, 1],
  });

  const animateOpacity = animation.interpolate({
    inputRange: [1, 1.5, 2],
    outputRange: [1, 0.6, 1],
  });

  const animateWobble = animation.interpolate({
    inputRange: [1, 1.25, 1.75, 2],
    outputRange: ['0deg', '-3deg', '3deg', '0deg'],
  });

  const animationStyle = {
    transform: [{ scale: animateScale }, { rotate: animateWobble }],
    opacity: animateOpacity,
  };

  const rate = (index: number) => {
    if (!readOnly && onPress) {
      onPress(index);
      animate();
    }

    return;
  };

  return (
    <RatingContainer>
      {stars.map((star, index) => (
        <TouchableWithoutFeedback key={index} onPress={() => rate(star)}>
          <StarContainer style={star <= rating ? animationStyle : ''}>
            <Star fill={star <= rating ? COLORS.tabasco : COLORS.beige} width={starWidth} height={starHeight} />
          </StarContainer>
        </TouchableWithoutFeedback>
      ))}
    </RatingContainer>
  );
};

const RatingContainer = styled(View)`
  flex-direction: row;
`;

const StarContainer = styled(Animated.View)`
  padding-top: 8px;
  padding-bottom: 8px;
`;
