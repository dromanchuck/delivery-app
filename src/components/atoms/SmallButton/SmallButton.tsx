import React from 'react';
import styled from 'styled-components';

import { Text, TouchableOpacity } from 'react-native';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';

interface IButton {
  isActive: boolean;
  width?: number;
}

interface IProps extends IButton {
  name: string;
  disabled?: boolean;
  onPress?: () => void;
}

export const SmallButton = ({ name, isActive, onPress, disabled = false }: IProps) => (
  <ButtonContainer isActive={isActive} onPress={!disabled ? onPress : () => {}} activeOpacity={disabled ? 1 : 0.7}>
    <ButtonText>{name}</ButtonText>
  </ButtonContainer>
);

const ButtonContainer = styled(TouchableOpacity)`
  background-color: ${({ isActive }: IButton) => (isActive ? COLORS.green : COLORS.charcoalLight)};
  justify-content: center;
  align-items: center;
  padding: 4px 12px;
`;

const ButtonText = styled(Text)`
  font-size: 12px;
  line-height: 16px;
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('WorkSans', 700)};
`;
