import React, { ReactNode } from 'react';
import styled from 'styled-components';
import { Text, View } from 'react-native';

import { COLORS } from 'core/constants';
import { isIOS } from 'services/PlatformService';
import { EIconsNames, Icon } from 'atoms';
import { getFontFamily } from 'services/FontService';

interface IProps {
  title: string;
  description: string;
  children: ReactNode;
  isActive: boolean;
}

export const Section = ({ title, description, children, isActive }: IProps) => {
  return (
    <SectionContainer>
      <SectionTitleContainer>
        <Icon name={EIconsNames.ecoGameLeaf} color={isActive ? COLORS.green : COLORS.charcoal} width={24} height={24} />
        <SectionTitle>{title}</SectionTitle>
      </SectionTitleContainer>
      <SectionDescription>{description}</SectionDescription>
      {children}
    </SectionContainer>
  );
};

const SectionContainer = styled(View)`
  padding-top: 16px;
  border-top-width: 1px;
  border-bottom-width: 1px;
  border-top-color: ${COLORS.divider};
  border-bottom-color: ${COLORS.divider};
  ${isIOS ? `background-color: ${COLORS.eggWhite};` : ''}
`;

const SectionTitleContainer = styled(View)`
  flex-direction: row;
  align-items: center;
  margin-left: 16px;
`;

const SectionTitle = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-weight: 800;
  font-size: 18px;
  line-height: 28px;
  margin-left: 16px;
  color: ${COLORS.charcoal};
`;

export const SectionDescription = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-weight: 400;
  font-size: 14px;
  line-height: 20px;
  margin-left: 56px;
  padding-right: 25px;
  margin-top: 8px;
  color: ${COLORS.charcoalLight};
`;
