import React from 'react';
import { Text, View } from 'react-native';
import styled from 'styled-components';

import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';

interface IProps {
  children: string;
}

export const SectionTitle = ({ children: text }: IProps) => {
  return (
    <Section>
      <Title>{text}</Title>
    </Section>
  );
};

const Title = styled(Text)`
  padding-left: 16;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 14px;
  line-height: 20px;
  color: ${COLORS.charcoalLight};
  text-transform: uppercase;

  padding-top: 10px;
  display: flex;
  min-height: 36px;
`;

const Section = styled(View)`
  border-top-width: 1;
  border-bottom-width: 1;
  border-color: ${COLORS.divider};
  background: ${COLORS.lightGray};
`;
