import React, { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { CurrencyType } from 'core/types';
import { getDisplayedPrice } from 'core/helpers';
import { Footer } from 'atoms';

interface IProps {
  totalSum: number;
  currency: string;
  children: ReactNode;
}

export const OrderTotalSum = ({ totalSum = 0, currency, children }: IProps) => {
  const { t } = useTranslation('common');

  return (
    <Footer
      label={t('Order total')}
      value={`${totalSum < 0 ? getDisplayedPrice(currency, 0) : getDisplayedPrice(currency, totalSum)}${
        CurrencyType[currency]
      }`}>
      {children}
    </Footer>
  );
};
