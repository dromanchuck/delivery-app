import { COLORS } from 'core/constants';
import React, { ReactNode } from 'react';
import { Text, View } from 'react-native';
import styled from 'styled-components';

import { getFontFamily } from 'services/FontService';

interface IProps {
  children: ReactNode;
}

export const AuthContent = ({ children }: IProps) => (
  <View style={{ width: '100%', paddingLeft: 16, paddingRight: 16, height: '100%' }}>{children}</View>
);

export const AuthHeading = styled(Text)`
  color: ${COLORS.charcoal};
  font-size: 36px;
  line-height: 48px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  padding-top: 24px;
  padding-bottom: 24px;
`;

export const TopBar = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  padding-top: 15px;
  margin-bottom: 13px;
  margin-left: 16px;
  margin-right: 16px;
`;
