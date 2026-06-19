import React from 'react';
import { StyleProp, ViewProps } from 'react-native';

import { Svg, Path } from 'react-native-svg';

interface IProps {
  width?: number;
  height?: number;
  isLiked: boolean;
  color?: string;
  bg?: string;
  style?: StyleProp<ViewProps>;
  onPress?: () => void;
}

export const LikeButton = ({
  width = 18,
  height = 16,
  isLiked,
  color = '#fff',
  bg = 'none',
  onPress,
  style,
}: IProps) => {
  const stroke = isLiked ? '#FF4646' : color;
  const fill = isLiked ? '#FF4646' : bg;
  return (
    <Svg width={width} height={height} viewBox="-2 -1 20 16" fill="none" onPress={onPress} style={style}>
      <Path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M7.86243 13.763C7.69561 13.763 7.52814 13.6993 7.40082 13.5717L1.27613 7.4473C-0.425376 5.74612 -0.425376 2.97775 1.27613 1.27625C2.97698 -0.42558 5.74568 -0.425253 7.44685 1.27625L7.86243 1.69183L8.27508 1.27886C9.97658 -0.422315 12.745 -0.422968 14.4461 1.27886C16.1476 2.98004 16.1476 5.74841 14.4461 7.44959L8.32405 13.5717C8.19673 13.6993 8.02958 13.763 7.86243 13.763Z"
        strokeWidth={2}
        stroke={stroke}
        fill={fill}
      />
    </Svg>
  );
};
