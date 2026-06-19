import React, { memo } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import styled from 'styled-components';
import { BorderlessButton } from 'react-native-gesture-handler';

import { Label } from 'atoms/TabLabel';
import { COLORS } from 'core/constants';

interface IProps {
  category: string;
  selectedIndex: Animated.SharedValue<number>;
  index: number;
  onLayout: (width: number) => void;
  onPress: () => void;
}

export const ProviderTab = memo(({ category, selectedIndex, index, onLayout, onPress }: IProps) => {
  const labelStyle = useAnimatedStyle(() => {
    return {
      opacity: withTiming(selectedIndex.value === index ? 0 : 1, { duration: 200 }),
    };
  }, [selectedIndex, index]);

  return (
    <Wrapper onPress={onPress} activeOpacity={0.8}>
      <Label
        category={category}
        focused={true}
        color={COLORS.eggWhite}
        isFavorites={category === 'Favorites'}
        onLayout={onLayout}
      />
      <Animated.View style={[StyleSheet.absoluteFillObject, { top: 10 }, labelStyle]}>
        <Label
          category={category}
          color={COLORS.charcoalLight}
          focused={false}
          isFavorites={category === 'Favorites'}
          onLayout={onLayout}
        />
      </Animated.View>
    </Wrapper>
  );
});

const Wrapper = styled(BorderlessButton)`
  margin-right: 10;
  padding: 10px 0px;
  align-items: center;
`;
