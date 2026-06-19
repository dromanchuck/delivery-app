import { COLORS } from 'core/constants';
import React, { ReactNode } from 'react';
import { View } from 'react-native';
import styled from 'styled-components';

export interface IContent {
  children: ReactNode;
}

export const renderContentCommon = ({ children }: IContent) => () => {
  return <Wrapper>{children}</Wrapper>;
};

const Wrapper = styled(View)`
  background: ${COLORS.eggWhite};
  height: 100%;
`;
