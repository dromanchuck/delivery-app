import React from 'react';
import styled from 'styled-components';

import { View, Text, TouchableOpacity } from 'react-native';
import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

interface IProps {
  label: string;
  onPress: () => void;
}

export const CustomDropdownDrawerItem = ({ label, onPress }: IProps) => {
  return (
    <ItemContainer onPress={onPress} activeOpacity={0.8}>
      <ItemLabelContainer>
        <ItemLabelText>{label}</ItemLabelText>
      </ItemLabelContainer>
    </ItemContainer>
  );
};

const ItemContainer = styled(TouchableOpacity)`
  flex-direction: row;
  align-items: center;
  margin: 12px 16px;
`;

const ItemLabelContainer = styled(View)`
  margin-left: 36px;
`;

const ItemLabelText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 16px;
  line-height: 28px;
  color: ${COLORS.charcoal};
`;
