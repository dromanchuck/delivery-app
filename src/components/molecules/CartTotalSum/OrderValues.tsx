import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';

import { Icon, EIconsNames } from 'atoms';
import { COLORS } from 'core/constants';
import { SumLabel } from './common';
import { getDisplayedPrice } from 'core/helpers';
import { CurrencyType } from 'core/types';

interface IProps {
  currency: string;
  grossSum: number;
  includedVat: number;
  discountAmount: number;
  tips?: number;
  label?: string;
  onCloseCoupon?: () => void;
}

export const OrderValues = ({
  grossSum,
  includedVat,
  label,
  discountAmount,
  currency,
  tips,
  onCloseCoupon,
}: IProps) => {
  const { t } = useTranslation('common');

  return (
    <>
      <Sum style={{ paddingTop: 20 }}>
        <SumLabel>{label || t('Sum Total')}</SumLabel>
        {Boolean(currency) && (
          <SumLabel>
            {grossSum && grossSum < 0 ? getDisplayedPrice(currency, 0) : getDisplayedPrice(currency, grossSum)}
            {CurrencyType[currency]}
          </SumLabel>
        )}
      </Sum>
      <Sum>
        <VatLabel>{t('Included VAT')}</VatLabel>
        {Boolean(currency) && (
          <VatLabel>
            {includedVat && includedVat < 0 ? getDisplayedPrice(currency, 0) : getDisplayedPrice(currency, includedVat)}{' '}
            {CurrencyType[currency]}
          </VatLabel>
        )}
      </Sum>
      {tips || discountAmount ? (
        <CouponSum>
          {tips ? (
            <Sum>
              <VatLabel>{t('Tip')}</VatLabel>
              {Boolean(currency) && (
                <VatLabel>
                  {tips && tips < 0 ? getDisplayedPrice(currency, 0) : getDisplayedPrice(currency, tips)}{' '}
                  {CurrencyType[currency]}
                </VatLabel>
              )}
            </Sum>
          ) : null}
          {Boolean(discountAmount) ? (
            <Sum>
              <CouponBox>
                <VatLabel>{t('Voucher')}</VatLabel>
                {onCloseCoupon && (
                  <Close onPress={onCloseCoupon}>
                    <CloseWrapper>
                      <Icon name={EIconsNames.closeWhite} width={9} height={9} />
                    </CloseWrapper>
                  </Close>
                )}
              </CouponBox>

              <Discount>{`- ${Boolean(discountAmount) ? getDisplayedPrice(currency, discountAmount) : 0} ${
                CurrencyType[currency]
              }`}</Discount>
            </Sum>
          ) : null}
        </CouponSum>
      ) : null}
    </>
  );
};

const VatLabel = styled(SumLabel)``;

const CouponBox = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

const Close = styled(TouchableOpacity)`
  height: 32;
  align-items: center;
  justify-content: center;
`;

const CloseWrapper = styled(View)`
  background: ${COLORS.charcoalLight};
  width: 16;
  height: 16;
  border-radius: 8;
  justify-content: center;
  align-items: center;
  margin-left: 5;
`;

const Discount = styled(SumLabel)`
  color: ${COLORS.green};
`;

const Sum = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  margin-bottom: 8;
  padding-left: 16;
  padding-right: 16;
`;

const CouponSum = styled(View)`
  border-top-width: 1;
  border-top-color: ${COLORS.charcoalMedium};
  padding-top: 16;
  padding-bottom: 16;
`;
