import React from 'react';
import { View, Text } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import { EdgeInsets } from 'react-native-safe-area-context';

import { changeTipsPercent, IState } from 'core';
import { TipsCard } from './TipsCard';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';

interface IProps {
  currency: string;
  totalSum: number;
  insets: EdgeInsets;
  onClose: () => void;
}

const percents = [0, 5, 10, 15];

export const TipsContent = ({ currency, totalSum, onClose, insets }: IProps) => {
  const tipsPercent = useSelector(({ cart: { tipsPercent } }: IState) => tipsPercent);
  const dispatch = useDispatch();
  const { t } = useTranslation('cart');

  const selectTipsPercent = (percent: number) => {
    onClose();
    requestAnimationFrame(() => dispatch(changeTipsPercent(percent)));
  };

  return (
    <View style={{ paddingBottom: insets.bottom + 100 }}>
      <InfoContainer>
        <Info>{t('I want my tip to be paid out to the employees')}</Info>
      </InfoContainer>
      {percents.map(percent => (
        <TipsCard
          key={String(percent)}
          tipsSum={(totalSum * percent) / 100}
          currency={currency}
          percent={percent}
          isActive={percent === tipsPercent}
          onPress={() => selectTipsPercent(percent)}
        />
      ))}
    </View>
  );
};

const Info = styled(Text)`
  font-size: 16px;
  line-height: 28px;
  color: ${COLORS.charcoal};
  font-family: ${getFontFamily('AlegreyaSans', 700)};
`;

const InfoContainer = styled(View)`
  flex-direction: row;
  margin-right: 16;
  margin-left: 16;
  padding-left: 16;
  border-left-width: 2;
  border-left-color: ${COLORS.saffron};
  margin-top: 16;
`;
