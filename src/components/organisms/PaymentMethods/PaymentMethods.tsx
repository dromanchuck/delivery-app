import React, { forwardRef, useCallback, RefObject } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import { IState, setCartPaymentMethod } from 'core';
import { CartBottomSheet } from 'molecules/CartBottomSheet';
import { selectCards, selectCurrentPaymentId } from 'core/selectors';

import { PaymentMethodsContent } from './PaymentMethodsContent';
import { CARD_HEIGHT } from './constants';
import { PaymentType } from 'core/reducers/CartReducer';

export const PaymentMethods = forwardRef(({ cardFormRef }: { cardFormRef: RefObject<any> }, ref: any) => {
  const { t } = useTranslation('paymentsMethods');

  const dispatch = useDispatch();
  const paymentMethods = useSelector(selectCards);
  const defaultPaymentId = useSelector(selectCurrentPaymentId);
  const nativePayment = useSelector(({ payments: { nativeMethod } }: IState) => nativeMethod);

  const { length } = paymentMethods || [];

  const addNewCardHandler = useCallback(() => {
    ref?.current?.hide();

    requestAnimationFrame(() => cardFormRef?.current?.show());
  }, [ref, cardFormRef]);

  const changePaymentHandler = useCallback(
    (paymentId: string, type: PaymentType) => () => {
      ref?.current?.hide();
      requestAnimationFrame(() => dispatch(setCartPaymentMethod({ type, paymentId })));
    },
    [dispatch, ref],
  );

  const onClose = useCallback(() => {
    ref?.current?.hide();
  }, [ref]);

  return paymentMethods && defaultPaymentId ? (
    <>
      <CartBottomSheet
        ref={ref}
        onClose={onClose}
        length={nativePayment ? length + 1 : length}
        cardHeight={CARD_HEIGHT}
        addNewItem={addNewCardHandler}
        title={t('Payment Methods')}
        buttonText={t('Add new')}>
        <PaymentMethodsContent
          paymentMethods={paymentMethods}
          changePayment={changePaymentHandler}
          nativePayment={nativePayment as string}
          defaultPaymentId={defaultPaymentId}
        />
      </CartBottomSheet>
    </>
  ) : null;
});
