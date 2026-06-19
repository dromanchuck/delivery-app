import React, { useCallback, forwardRef } from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { EdgeInsets } from 'react-native-safe-area-context';

import { CartBottomSheet } from 'molecules';
import { TipsContent } from './TipsContent';
import { IState } from 'core';

interface IProps {
  insets: EdgeInsets;
}

const CARD_HEIGHT = 96;

export const Tips = forwardRef(({ insets }: IProps, ref) => {
  const { totalSum, currency } = useSelector(({ cart: { grossSum, currency, tipsAmount } }: IState) => ({
    totalSum: grossSum,
    currency,
    tipsAmount,
  }));

  const { t } = useTranslation('cart');

  const onCloseHandler = useCallback(() => {
    ref?.current?.hide();
  }, [ref]);

  return (
    <CartBottomSheet ref={ref} cardHeight={CARD_HEIGHT} length={4} onClose={onCloseHandler} title={t('Tips')}>
      <TipsContent currency={currency} totalSum={totalSum} onClose={onCloseHandler} insets={insets} />
    </CartBottomSheet>
  );
});
