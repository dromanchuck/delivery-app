import { TFunction } from 'i18next';

import { CouponType } from 'core/reducers/CouponsReducer';
import { getDisplayedPrice } from 'core/helpers';
import { CurrencyType } from 'core/types';

export function getCouponText(type: CouponType, amount: number, currency: string = 'EUR', t: TFunction) {
  if (type === CouponType.PARTIAL_AMOUNT) {
    return `${t('Current value')}: ${getDisplayedPrice(currency, amount)}${CurrencyType[currency]}`;
  }

  if (type === CouponType.PERCENT) {
    return `${amount}% ${t('off')}`;
  }

  if (type === CouponType.SINGLE_AMOUNT) {
    return `${getDisplayedPrice(currency, amount)}${CurrencyType[currency]} ${t('off')}`;
  }

  return `${getDisplayedPrice(currency, amount)}${CurrencyType[currency]} ${t('off')}`;
}
