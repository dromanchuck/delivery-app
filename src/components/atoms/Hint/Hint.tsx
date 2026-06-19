import React from 'react';
import { StyleProp, Text, View, ViewStyle } from 'react-native';
import styled from 'styled-components';

import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';

interface IProps {
  children: string;
  isDark?: boolean;
  contentContainerStyle?: StyleProp<ViewStyle>;
  topBorder?: boolean;
  bottomBorder?: boolean;
}

export const Hint = ({
  children: text,
  contentContainerStyle,
  isDark = false,
  topBorder = false,
  bottomBorder = false,
}: IProps) => {
  return (
    <Container topBorder={topBorder} style={contentContainerStyle} bottomBorder={bottomBorder}>
      <Line />
      <Message isDark={isDark}>{text}</Message>
    </Container>
  );
};

const Container = styled(View)<{ topBorder?: boolean; bottomBorder?: boolean }>`
  padding-bottom: 16;
  padding-top: 16;
  ${({ topBorder }) =>
    topBorder
      ? `border-top-width: 1;
       border-top-color: ${COLORS.charcoalMedium};`
      : ''}
  ${({ bottomBorder }) =>
    bottomBorder
      ? `border-bottom-width: 1;
       border-bottom-color: ${COLORS.charcoalMedium};`
      : ''}
  flex-direction: row;
  align-items: center;
`;

const Line = styled(View)`
  width: 2;
  height: 100%;
  margin-left: 16;
  background: ${COLORS.tabasco};
`;

const Message = styled(Text)<{ isDark: boolean }>`
  font-size: 16px;
  line-height: 24px;
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  margin-left: 16;
  color: ${({ isDark }) => (isDark ? COLORS.charcoal : COLORS.eggWhite)};
`;
