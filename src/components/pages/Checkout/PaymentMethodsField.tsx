import React, { useCallback, useRef } from 'react';
import styled from 'styled-components';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { Portal } from 'react-native-paper';

import { EIconsNames, Icon, PaymentIcon } from 'atoms';
import { CartField } from 'molecules';
import { PaymentMethods } from 'organisms';

import { selectCurrentPaymentMethod } from 'core/selectors';
import { isIOS } from 'services/PlatformService';
import { COLORS } from 'core/constants';

import { NewCardForm } from '../NewCardForm';
import { useMountState } from 'hooks';

const iconSize = {
  width: 24,
  height: 24,
};

const iconStyle = { marginLeft: 26 };

interface IProps {
  highlightPaymentMethod: boolean;
}

export const PaymentMethodsField = ({ highlightPaymentMethod }: IProps) => {
  const paymentMethod = useSelector(selectCurrentPaymentMethod);
  const hasPaymentMethod = Boolean(paymentMethod?.brand);
  const { t } = useTranslation('cart');
  const paymentsRef = useRef(null);
  const cardFormRef = useRef(null);
  const isMounted = useMountState();

  const showPaymentMethod = useCallback(() => {
    if (!hasPaymentMethod) {
      cardFormRef?.current?.show();

      return;
    }

    paymentsRef?.current?.show();
  }, [paymentsRef, hasPaymentMethod, cardFormRef]);

  return (
    <>
      {hasPaymentMethod ? (
        <CartField
          onPress={showPaymentMethod}
          iconName={highlightPaymentMethod ? EIconsNames.valletRed : EIconsNames.vallet}
          style={{ backgroundColor: isIOS ? COLORS.eggWhite : undefined }}
          iconSize={iconSize}
          title={paymentMethod?.lastFour || paymentMethod?.brand || ''}
          subtitle={t('Payment method')}
          titleIcon={paymentMethod?.lastFour ? <Icon name={EIconsNames.pmDots} /> : undefined}
          rightChild={
            <PaymentCheckOut>
              <PaymentIconCheckOut brand={paymentMethod?.brand || ''} />
              <Icon name={EIconsNames.rightArrowBlack} width={8} height={14} style={iconStyle} />
            </PaymentCheckOut>
          }></CartField>
      ) : (
        <CartField
          onPress={showPaymentMethod}
          iconName={EIconsNames.vallet}
          iconSize={iconSize}
          style={{ backgroundColor: isIOS ? COLORS.eggWhite : undefined }}
          title={t('Payment method')}
          subtitleStyle={highlightPaymentMethod ? { color: COLORS.tabasco } : undefined}
          subtitle={highlightPaymentMethod ? t('Please add a payment method') : t('Add payment method')}
        />
      )}
      {isMounted ? (
        <>
          <Portal>
            <NewCardForm ref={cardFormRef} isCart />
          </Portal>
          <Portal>
            <PaymentMethods ref={paymentsRef} cardFormRef={cardFormRef} />
          </Portal>
        </>
      ) : null}
    </>
  );
};

const PaymentIconCheckOut = styled(PaymentIcon)`
  width: 37px;
  height: 24px;
`;

const PaymentCheckOut = styled(View)`
  flex-direction: row;
  align-items: center;
`;
