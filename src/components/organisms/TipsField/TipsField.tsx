import React from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { CartField } from 'molecules';
import { CurrencyType } from 'core/types';
import { getDisplayedPrice } from 'core/helpers';
import { Icon, EIconsNames } from 'atoms';
import { isIOS } from 'services/PlatformService';
import { COLORS } from 'core/constants';
import { percentTextMap } from 'organisms/Tips';

interface IProps {
  tipsAmount: number;
  tipsPercent: number;
  grossSum: number;
  currency: string;
  hideDivider: boolean;
  hideArrow: boolean;
  onPress?: () => void;
}

export const TipsField = ({ tipsAmount, tipsPercent, grossSum, currency, hideDivider, hideArrow, onPress }: IProps) => {
  const { t } = useTranslation('cart');

  return (
    <CartField
      title={
        tipsPercent > 0
          ? `${t('Tip')} ${tipsPercent}% (${getDisplayedPrice(currency, tipsAmount || (grossSum * tipsPercent) / 100)}${
              CurrencyType[currency]
            })`
          : t('Tips')
      }
      onPress={onPress}
      style={{ backgroundColor: isIOS ? COLORS.eggWhite : undefined }}
      subtitle={tipsPercent > 0 ? t(percentTextMap[tipsPercent]) : t('Loving the service you get?')}
      hideDivider={hideDivider}
      rightChild={hideArrow ? <View /> : undefined}>
      <Icon name={tipsPercent > 0 ? EIconsNames.bigFinger : EIconsNames.tips} width={24} height={24} />
    </CartField>
  );
};
