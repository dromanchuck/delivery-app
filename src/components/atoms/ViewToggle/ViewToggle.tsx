import React from 'react';
import { Svg, Rect, G } from 'react-native-svg';

interface IProps {
  isActive: boolean;
  type: 'list' | 'grid';
}

export const ViewToggle = ({ isActive, type }: IProps) => {
  const color = isActive ? '#FDB12E' : '#868686';
  return type === 'list' ? (
    <Svg width="16" height="16" viewBox="0 0 12 12" fill="none">
      <Rect width="12" height="2.4" fill={color} />
      <Rect y="4.80005" width="12" height="2.4" fill={color} />
      <Rect y="9.6001" width="12" height="2.4" fill={color} />
    </Svg>
  ) : (
    <Svg width="20" height="20" viewBox="0 0 16 16" fill="none">
      <G opacity="0.64">
        <Rect x="2" y="2" width="4.07547" height="4.07547" fill={color} />
        <Rect x="10" y="2" width="4.07547" height="4.07547" fill={color} />
        <Rect x="10" y="10" width="4.07547" height="4.07547" fill={color} />
        <Rect x="2" y="10" width="4.07547" height="4.07547" fill={color} />
      </G>
    </Svg>
  );
};
