import React from 'react';
import { useTranslation } from 'react-i18next';

import { CurrencyType, IDeliverySettings } from 'core/types';
import { getDisplayedPrice } from 'core/helpers';
import { Hint } from 'atoms';
import { StyleSheet } from 'react-native';

interface IProps {
  delivery_settings: IDeliverySettings;
  currency: string;
}

export const DeliveryConditions = ({ delivery_settings, currency }: IProps) => {
  const { t } = useTranslation('receiveOrder');

  const currencyCode = CurrencyType[currency];

  const zip_codes = delivery_settings?.zip_codes
    ? delivery_settings?.zip_codes.length <= 1
      ? delivery_settings?.zip_codes.join(', ')
      : delivery_settings?.zip_codes.slice(0, delivery_settings?.zip_codes.length - 1).join(', ') +
        ' ' +
        t('and') +
        ' ' +
        delivery_settings?.zip_codes[delivery_settings?.zip_codes.length - 1]
    : null;

  const deliveryTime = delivery_settings?.time || '00:00';
  const [hours, minutes] = deliveryTime.split(':');
  const minutesValue = hours ? Number(hours) * 60 + Number(minutes) : Number(minutes);

  return (
    <>
      {typeof delivery_settings?.minimum_order_amount === 'number' && (
        <Hint contentContainerStyle={styles.hint} isDark>
          {t('minOrderValue', {
            minimum_order_amount: `${getDisplayedPrice(
              currency,
              delivery_settings?.minimum_order_amount,
            )} ${currencyCode}`,
          })}
        </Hint>
      )}
      {typeof delivery_settings?.cost === 'number' && (
        <Hint contentContainerStyle={styles.hint} isDark>
          {t('deliveryCost', {
            cost: `${getDisplayedPrice(currency, delivery_settings?.cost)} ${currencyCode}`,
          })}
        </Hint>
      )}
      {typeof delivery_settings?.free_threshold === 'number' && delivery_settings?.free_threshold > 0 && (
        <Hint contentContainerStyle={styles.hint} isDark>
          {t('freeTreshold', {
            free_threshold: `${getDisplayedPrice(currency, delivery_settings?.free_threshold)} ${currencyCode}`,
          })}
        </Hint>
      )}
      {delivery_settings?.zip_codes ? (
        <Hint contentContainerStyle={styles.hint} isDark>
          {t('zipCodes', { zip_codes })}
        </Hint>
      ) : null}
      {minutesValue > 0 ? (
        <Hint contentContainerStyle={styles.hint} isDark>
          {t('deliveryTime', { time: minutesValue })}
        </Hint>
      ) : null}
    </>
  );
};

const styles = StyleSheet.create({
  hint: { paddingBottom: 8, paddingTop: 8 },
});
