import React from 'react';
import { View } from 'react-native';
import styled from 'styled-components';

import { SCREEN_WIDTH } from 'services/PlatformService';

import { COLORS } from 'core/constants';

interface IProps {
  background?: string;
}

export const RowDivider = ({ background }: IProps) => <Divider background={background} />;

const Divider = styled(View)<IProps>`
  width: ${SCREEN_WIDTH - 73};
  height: 1px;
  background: ${({ background }) => background || COLORS.divider};
  align-self: flex-end;
  position: absolute;
  right: 0;
  bottom: 0;
`;
