import React from 'react';
import styled from 'styled-components';

import { Text } from 'react-native';

import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

interface IProps {
  text?: string;
  title: string;
}

export const InfoView = ({ title, text }: IProps) => {
  return (
    <>
      <InfoViewTitle>{title}</InfoViewTitle>
      <InfoViewText>{text?.trim()}</InfoViewText>
    </>
  );
};

const InfoViewTitle = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 16px;
  line-height: 20px;
  color: ${COLORS.charcoalLight};
`;

const InfoViewText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 16px;
  line-height: 20px;
  color: ${COLORS.charcoal};
`;
