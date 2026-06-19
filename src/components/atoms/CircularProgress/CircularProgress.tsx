import React, { useMemo } from 'react';
import Animated from 'react-native-reanimated';

import { StyleSheet, View } from 'react-native';

import { Circle } from './Circle';

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    transform: [{ rotate: '90deg' }],
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

interface IProps {
  backgroundColor: string;
  foregroundColor: string;
  value: number;
  size: number;
}

export const CircularProgress = ({ backgroundColor, foregroundColor, value, size }: IProps) => {
  const progress = useMemo(() => new Animated.Value(value), [value]);
  const radius = size / 2;
  const strokeWidth = size;

  return (
    <View style={[styles.container, { width: size - 1, height: size - 1, borderRadius: size - 1 }]}>
      <View style={[styles.overlay, { backgroundColor: value === 1 ? foregroundColor : undefined }]}>
        <Circle radius={radius} bg={backgroundColor} fg={foregroundColor} {...{ progress }} />
      </View>
      <View style={[styles.overlay, { backgroundColor: value === 1 ? foregroundColor : undefined }]}>
        <View
          style={{
            width: radius * 2 - strokeWidth,
            height: radius * 2 - strokeWidth,
            borderRadius: radius - strokeWidth / 2,
            backgroundColor: backgroundColor,
          }}
        />
      </View>
    </View>
  );
};
