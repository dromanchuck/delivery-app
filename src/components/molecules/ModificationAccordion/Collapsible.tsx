import React, { ReactNode } from 'react';
import { View } from 'react-native';
import styled from 'styled-components';

interface IProps {
  collapsed: boolean;
  children: ReactNode;
}

export const Collapsible = ({ collapsed, children }: IProps) => {
  return <Wrapper collapsed={collapsed}>{children}</Wrapper>;
};

const Wrapper = styled(View)<{ collapsed: boolean }>`
  ${({ collapsed }) =>
    collapsed &&
    `
    position: absolute;
    z-index: 0;
    opacity: 0;
    left: -1000;

  `}
`;
