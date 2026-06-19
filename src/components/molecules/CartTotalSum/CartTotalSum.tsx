import React, { ReactNode } from 'react';
import styled from 'styled-components';

import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from 'core/constants';
import { OrderTotalSum } from './OrderTotalSum';
import { OrderValues } from './OrderValues';

interface IProps {
  currency: string;
  totalSum: number;
  includedVat?: number;
  discountAmount?: number;
  children?: ReactNode;
  grossSum?: number;
  label?: string;
  hideValues?: boolean;
  tips?: number;
  onCloseCoupon?: () => void;
}

export const CartTotalSum = ({
  currency,
  totalSum,
  grossSum,
  includedVat,
  label,
  discountAmount,
  onCloseCoupon,
  children,
  tips,
  hideValues = false,
}: IProps) => {
  const insets = useSafeAreaInsets();

  return (
    <SumWrapper style={{ paddingBottom: insets.bottom }}>
      {!hideValues && (
        <OrderValues
          grossSum={grossSum || 0}
          includedVat={includedVat || 0}
          discountAmount={discountAmount || 0}
          label={label}
          onCloseCoupon={onCloseCoupon}
          currency={currency}
          tips={tips}
        />
      )}
      <OrderTotalSum totalSum={totalSum} currency={currency}>
        {children}
      </OrderTotalSum>
    </SumWrapper>
  );
};

const SumWrapper = styled(View)`
  background: ${COLORS.charcoal};
`;
