import React from 'react';
import styled from 'styled-components';
import { Text, TouchableOpacity } from 'react-native';

import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

interface IButton {
  isGreen: boolean;
}

interface IProps {
  text: string;
  onPress: () => void;
  isGreen?: boolean;
}

export const ButtonModal = ({ onPress, isGreen = false, text }: IProps) => {
  return (
    <Btn isGreen={isGreen} onPress={onPress}>
      <ButtonText>{text}</ButtonText>
    </Btn>
  );
};

const Btn = styled(TouchableOpacity)<IButton>`
  position: relative;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  flex: 1;
  background: ${({ isGreen }) => (isGreen ? COLORS.green : COLORS.charcoal)};
`;

const ButtonText = styled(Text)`
  text-transform: uppercase;
  text-align: center;
  font-family: ${getFontFamily('WorkSans', 600)};
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.eggWhite};
`;
