import { COLORS } from 'core/constants';
import React from 'react';
import { View } from 'react-native';
import styled from 'styled-components';

import { Description } from './MenuItem';

interface IProps {
  children: string;
}

export const DotItem = ({ children: description }: IProps) => {
  return (
    <Container>
      <Dot />
      <DescriptionText>{description}</DescriptionText>
    </Container>
  );
};

const Container = styled(View)`
  flex-direction: row;
  margin-left: 35;
  margin-bottom: 15;
`;

const Dot = styled(View)`
  width: 2;
  height: 2;
  background: ${COLORS.charcoal};
  border-radius: 50;
  margin-top: 10;
`;

const DescriptionText = styled(Description)`
  margin-left: 10;
`;
