import React from 'react';
import { View, StyleProp, ViewStyle } from 'react-native';
interface IProps {
  color: string;
  radius: number;
  style?: StyleProp<ViewStyle>;
}

export default ({ color, radius, style }: IProps) => {
  return (
    <View
      style={{
        width: radius * 2,
        height: radius,
        overflow: 'hidden',
      }}>
      <View
        style={[
          {
            backgroundColor: color,
            width: radius * 2,
            height: radius * 2,
            borderRadius: radius,
          },
          style,
        ]}
      />
    </View>
  );
};
