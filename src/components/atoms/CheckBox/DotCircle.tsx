import React from 'react';
import styled from 'styled-components';
import { View } from 'react-native';
import { COLORS } from 'core/constants';

interface IProps {
  checked: boolean;
}

export const DotCircle = ({ checked }: IProps) => {
  return (
    <Container>
      <Wrapper>{checked && <Circle />}</Wrapper>
    </Container>
  );
};

const Container = styled(View)`
  margin-right: 10;
  margin-left: 0;
  padding: 10px 10px 10px 0;
  margin: 5px;
`;

const Wrapper = styled(View)`
  border: 1.2px solid ${COLORS.charcoal};
  width: 32;
  height: 32;
  align-items: center;
  justify-content: center;
`;

const Circle = styled(View)`
  background: ${COLORS.tabasco};
  width: 16;
  height: 16;
`;
