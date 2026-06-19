import { COLORS } from 'core/constants';
import React from 'react';

import { Svg, Path, Polygon, G } from 'react-native-svg';

interface IProps {
  width?: number;
  height?: number;
}

export const Triangle = ({ width = 13, height = 9 }: IProps) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 13 9" fill="none">
      <G id="Page-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <Polygon id="Triangle" fill={COLORS.tabasco} points="6.5 9 0 0 13 0" />
      </G>
    </Svg>
  );
};
