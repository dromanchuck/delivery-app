import React from 'react';
import { View, Text } from 'react-native';
import styled from 'styled-components';

import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';

interface IProps {
  children: string;
  index: number;
}

export const MenuItem = ({ children: description, index }: IProps) => {
  return (
    <Container>
      <Circle>
        <Index>{index}</Index>
      </Circle>
      <Description>{description}</Description>
    </Container>
  );
};

const Container = styled(View)`
  flex-direction: row;
  align-items: center;
  margin-bottom: 24;
`;

const Circle = styled(View)`
  width: 24;
  height: 24;
  border-radius: 100;
  background: ${COLORS.tabasco};
  align-items: center;
  justify-content: center;
`;

const Index = styled(Text)`
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('WorkSans')};
  font-size: 14px;
`;

export const Description = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoal};
  margin-left: 12;
  flex: 1;
`;
