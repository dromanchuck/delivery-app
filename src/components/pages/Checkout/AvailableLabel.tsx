import React from 'react';
import { useTranslation } from 'react-i18next';
import { View, Text } from 'react-native';
import styled from 'styled-components';

import { Icon, EIconsNames } from 'atoms';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';

export const AvailableLabel = () => {
  const { t } = useTranslation('cart');

  return (
    <Wrapper>
      <Label>{t('Available')}</Label>
      <Icon name={EIconsNames.rightArrowBlack} width={8} height={14} />
    </Wrapper>
  );
};

const Wrapper = styled(View)`
  flex-direction: row;
  align-items: center;
`;

const Label = styled(Text)`
  background: ${COLORS.green};
  font-size: 12px;
  line-height: 16px;
  color: ${COLORS.eggWhite};
  padding: 4px 12px;
  font-family: ${getFontFamily('WorkSans')};
  text-transform: uppercase;
  margin-right: 26;
`;
