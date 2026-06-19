import React from 'react';
import { Text, View } from 'react-native';
import { Switch } from 'react-native-gesture-handler';
import styled from 'styled-components';

import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';

interface IProps {
  text: string;
  isActive: boolean;
  onChange: () => void;
}

export const FilterToggle = ({ text, isActive, onChange }: IProps) => {
  return (
    <Container>
      <FilterText>{text}</FilterText>
      <Switch
        trackColor={{ false: COLORS.charcoal, true: COLORS.tabasco }}
        thumbColor={COLORS.eggWhite}
        ios_backgroundColor={COLORS.charcoal}
        onValueChange={onChange}
        value={isActive}
      />
    </Container>
  );
};

const Container = styled(View)`
  flex-direction: row;
  width: 100%;
  justify-content: space-between;
  padding-top: 16;
  padding-right: 15;
  padding-bottom: 16;
  border-bottom-width: 1;
  border-bottom-color: ${COLORS.divider};
`;

const FilterText = styled(Text)`
  font-size: 18px;
  line-height: 28px;
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  color: ${COLORS.charcoal};
`;
