import React, { ReactNode } from 'react';
import styled from 'styled-components';

import { TouchableOpacity } from 'react-native';

interface ISocialButton {
  backgroundColor: string;
  width: number;
  height: number;
}

interface IProps extends ISocialButton {
  children: ReactNode;
  onPress: () => void;
}

export const SocialButton = ({ children, backgroundColor, width, height, onPress }: IProps) => {
  return (
    <SocialButtonContainer backgroundColor={backgroundColor} width={width} height={height} onPress={onPress}>
      {children}
    </SocialButtonContainer>
  );
};

const SocialButtonContainer = styled(TouchableOpacity)`
  width: ${({ width }: ISocialButton) => `${width}px`};
  height: ${({ height }: ISocialButton) => `${height}px`};
  background-color: ${({ backgroundColor }: ISocialButton) => `${backgroundColor}`};
  align-items: center;
  justify-content: center;
  border-radius: 56px;
`;
