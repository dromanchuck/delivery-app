import React from 'react';
import styled from 'styled-components';
import { View, Text } from 'react-native';
import { useTranslation } from 'react-i18next';

import { CartField } from 'molecules';
import { getDisplayedPrice } from 'core/helpers';
import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';
import { percentTextMap } from './constants';
import { CurrencyType } from 'core/types';
import { EIconsNames, Icon } from 'atoms';

interface IProps {
  percent: number;
  isActive: boolean;
  tipsSum: number;
  currency: string;
  onPress: () => void;
}

export const TipsCard = ({ tipsSum, currency, percent, isActive = false, onPress }: IProps) => {
  const { t } = useTranslation('cart');

  return (
    <CartField
      useNativeDriver={false}
      onPress={onPress}
      titleStyle={{ fontFamily: getFontFamily('AlegreyaSans', 500) }}
      title={tipsSum > 0 ? `${getDisplayedPrice(currency, tipsSum)} ${CurrencyType[currency]}` : t('No tips')}
      subtitle={t(percentTextMap[percent])}
      rightChild={isActive ? <Icon name={EIconsNames.checked} width={11} height={9} /> : <View />}>
      <PercentView style={{ backgroundColor: percent !== 0 ? COLORS.saffron : COLORS.tabasco }}>
        <PercentText style={{ color: percent !== 0 ? COLORS.charcoal : COLORS.eggWhite }}>{percent}%</PercentText>
      </PercentView>
    </CartField>
  );
};

const PercentView = styled(View)`
  padding: 4px 8px;
  align-items: center;
  justify-content: center;
`;

const PercentText = styled(Text)`
  font-size: 12px;
  line-height: 16px;
  font-family: ${getFontFamily('WorkSans', 700)};
`;
