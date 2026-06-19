import React from 'react';
import styled from 'styled-components';

import { View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

import { TouchableOpacity, Payment, RowDivider } from 'atoms';
import { ICard } from 'core';
import { PaymentType } from 'core/reducers/CartReducer';

interface IProps {
  paymentMethods: ICard[];
  defaultPaymentId: string;
  nativePayment: string;
  changePayment: (id: string, type: PaymentType) => () => void;
}

export const PaymentMethodsContent = ({ paymentMethods, defaultPaymentId, changePayment, nativePayment }: IProps) => {
  return (
    <ScrollWrapper contentContainerStyle={{ paddingBottom: 30 }}>
      {nativePayment && (
        <TouchableOpacity activeOpacity={0.8} onPress={changePayment(nativePayment, PaymentType.STRIPE)}>
          <PaymentCard isLast={false}>
            <Payment brand={nativePayment} isActive={defaultPaymentId === nativePayment} />
          </PaymentCard>
          <RowDivider />
        </TouchableOpacity>
      )}
      {/* <TouchableOpacity activeOpacity={0.8} onPress={changePayment(PaymentType.PAYPAL, PaymentType.PAYPAL)}>
        <PaymentCard isLast={false}>
          <Payment brand={'PayPal'} isActive={defaultPaymentId === PaymentType.PAYPAL} />
        </PaymentCard>
        <RowDivider />
      </TouchableOpacity> */}
      {paymentMethods &&
        paymentMethods.length !== 0 &&
        paymentMethods.map(({ lastFour, brand, id }: ICard, index: number) => {
          const isActive = id === defaultPaymentId;

          return (
            <TouchableOpacity key={lastFour} activeOpacity={0.8} onPress={changePayment(id, PaymentType.STRIPE)}>
              <PaymentCard isLast={!nativePayment && index === paymentMethods.length - 1}>
                <Payment brand={brand} lastFour={lastFour} isActive={isActive} />
                {index !== paymentMethods.length - 1 && <RowDivider />}
              </PaymentCard>
            </TouchableOpacity>
          );
        })}
    </ScrollWrapper>
  );
};

const PaymentCard = styled(View)<{ isLast?: boolean }>`
  padding: 18px 0;
  margin-left: 20;
  padding-right: 30;
`;

const ScrollWrapper = styled(ScrollView)``;
