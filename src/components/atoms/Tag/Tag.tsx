import React, { memo } from 'react';
import styled from 'styled-components';
import { View, Text, StyleProp, ViewStyle, TextStyle } from 'react-native';

import { Icon, EIconsNames } from 'atoms/Icon';
import { getFontFamily } from 'services/FontService';

interface IProps {
  text: string;
  icon: EIconsNames;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  iconSize?: number[];
}

export const Tag = memo(({ text, icon, style, textStyle, iconSize = [] }: IProps) => {
  const [width, height] = iconSize as [number, number];

  return (
    <TagWrapper style={style}>
      <IconWrapper name={EIconsNames[icon]} width={width} height={height} />
      <TagText style={textStyle}>{text}</TagText>
    </TagWrapper>
  );
});

const TagWrapper = styled(View)`
  align-items: center;
  justify-content: center;
  flex-direction: row;
`;

const TagText = styled(Text)`
  font-size: 16px;
  line-height: 20px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  padding: 0 16px 0 2px;
`;

const IconWrapper = styled(Icon)`
  padding: 2.5px;
`;
