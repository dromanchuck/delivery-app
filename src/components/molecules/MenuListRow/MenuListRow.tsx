import React from 'react';
import styled from 'styled-components';

import { View, Text } from 'react-native';

import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';
import { Icon, EIconsNames, RectButton } from 'atoms';

interface IProps {
  text: string;
  children: React.ReactNode;
  onPress: () => void;
  withSeparator?: boolean;
  color?: string;
  chevron?: boolean;
}

export const MenuListRow = ({ children, text, onPress, withSeparator = true, color, chevron = true }: IProps) => (
  <RectButton activeOpacity={0.8} onPress={onPress}>
    <MenuListRowContainer>
      <MenuIcon>{children}</MenuIcon>
      <MenuListRowItem withSeparator={withSeparator}>
        <MenuName color={color}>{text}</MenuName>
        {chevron ? <Icon color={COLORS.charcoal} name={EIconsNames.rightArrowBlack} width={12} height={12} /> : null}
      </MenuListRowItem>
    </MenuListRowContainer>
  </RectButton>
);

const MenuIcon = styled(View)`
  width: 24px;
  height: 24px;
  align-items: center;
  justify-content: center;
  margin-bottom: 19px;
`;

const MenuListRowContainer = styled(View)`
  flex-direction: row;
  align-items: flex-end;
  padding-top: 18px;
  padding-left: 16px;
`;

const MenuName = styled(Text)<{ color?: string }>`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 18px;
  line-height: 28px;
  color: ${({ color }) => color || COLORS.charcoal};
`;

const MenuListRowItem = styled(View)<{ withSeparator: boolean }>`
  flex-direction: row;
  ${({ withSeparator }) =>
    withSeparator
      ? `
  border-bottom-width: 1px;
  border-bottom-color: ${COLORS.divider};
  `
      : ''}

  padding: 0 20px 16px 0;
  margin-left: 16px;
  flex: 1;
  align-items: center;
  justify-content: space-between;
`;
