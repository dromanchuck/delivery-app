import React from 'react';

import { Icon, EIconsNames } from '..';
import { getBrandName } from 'helpers/payments';

interface IProps {
  brand: string;
}

export const PaymentIcon = ({ brand }: IProps) => {
  const brandName = getBrandName(brand);

  return EIconsNames[brandName] ? <Icon name={EIconsNames[brandName] as EIconsNames} width={40} height={26} /> : null;
};
