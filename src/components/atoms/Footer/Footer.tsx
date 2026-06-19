import React, { ReactNode } from 'react';
import { View, Text } from 'react-native';
import styled from 'styled-components';

import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';

interface IProps {
  label?: string;
  value?: string;
  children?: ReactNode;
  valueComponent?: ReactNode;
}

export const Footer = ({ label, value, children, valueComponent }: IProps) => {
  const ValueComponent = valueComponent;
  return (
    <Container>
      <OrderSumWrapper>
        {label ? <Label>{label}:</Label> : null}
        {ValueComponent ? ValueComponent : value ? <Value>{value}</Value> : null}
      </OrderSumWrapper>
      {children}
    </Container>
  );
};

const OrderSumWrapper = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  width: 100%;
  align-self: center;
  padding-top: 16;
  padding-bottom: 16;
`;

const Container = styled(View)`
  padding-bottom: 20;
  border-top-color: ${COLORS.charcoalMedium};
  border-top-width: 1;
  padding-left: 16;
  padding-right: 16;
`;

const Label = styled(Text)`
  line-height: 28px;
  font-size: 18px;
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  color: ${COLORS.eggWhite};
`;

const Value = styled(Label)``;
