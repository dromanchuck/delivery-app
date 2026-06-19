import React from 'react';
import Animated from 'react-native-reanimated';
import styled from 'styled-components';

import { EIconsNames, Icon } from 'atoms';

interface IProps {
  opacity: Animated.Node<number>;
  icon: EIconsNames;
  height: number;
  width: number;
  left?: number;
}

export const Layer = ({ opacity, left, height, icon, width }: IProps) => {
  return (
    <LayerWrapper
      style={{
        opacity,
      }}>
      <Icon style={{ marginTop: 'auto', left }} name={icon} height={height} width={width} />
    </LayerWrapper>
  );
};

const LayerWrapper = styled(Animated.View)`
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
`;
