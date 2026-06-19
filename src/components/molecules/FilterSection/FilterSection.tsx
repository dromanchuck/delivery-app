import React, { ReactNode } from 'react';
import styled from 'styled-components';
import { View, Text } from 'react-native';
import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

interface IProps {
  children: ReactNode;
  heading: string;
}

export const FilterSection = ({ children, heading }: IProps) => {
  return (
    <Section>
      <FilterHeading>{heading}</FilterHeading>
      <ButtonContainer>{children}</ButtonContainer>
    </Section>
  );
};

const FilterHeading = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  font-size: 18px;
  line-height: 28px;
  color: ${COLORS.charcoal};
  text-align: left;
  margin-bottom: 12;
`;

const Section = styled(View)`
  padding: 0px 0 0 16px;
  width: 100%;
  margin-bottom: 24;
`;

const ButtonContainer = styled(View)`
  padding-top: 8px;
  padding-bottom: 24px;
  border-bottom-color: ${COLORS.divider};
  border-bottom-width: 1px;
  padding-right: 16;
`;
