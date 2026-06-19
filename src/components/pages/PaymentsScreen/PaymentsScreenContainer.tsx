import React, { useEffect, useCallback, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { StackNavigationProp } from '@react-navigation/stack';
import { Portal } from 'react-native-paper';

import { selectCards, selectDefaultCardId, getProfile } from 'selectors';

import {
  getUserCards,
  deleteCard,
  setDefaultPaymentMethod,
  refreshCards,
  IState,
  setDefaultPaymentMethodType,
} from 'core';

import { selectPaymentsLoading, selectPaymentsRefreshing, selectCoupons } from 'selectors';
import { useOnceCallback, usePaymentsError } from 'hooks';
import { toPaymentMethodType } from 'core/helpers';
import { IPaymentsListProps } from './PaymentsList';
import { PaymentsScreen } from './PaymentsScreen';
import { ICouponsListProps } from './CouponsList';
import { NewCardForm } from '../NewCardForm';

interface IParams {
  params?: { selectedIndex: number };
}

interface IProps {
  navigation: StackNavigationProp<{ NewCardForm: { hideSaveButton: boolean } }>;
  route: IParams;
}

export const PaymentsScreenContainer = ({ navigation, route: { params } }: IProps) => {
  const payments = useSelector(selectCards);
  const defaultCardId = useSelector(selectDefaultCardId);
  const dispatch = useDispatch();
  const isLoading = useSelector(selectPaymentsLoading);
  const isRefreshing = useSelector(selectPaymentsRefreshing);
  const coupons = useSelector(selectCoupons);
  const { default_payment_method_type } = useSelector(getProfile);
  const nativePaymentMethod = useSelector(({ payments: { nativeMethod } }: IState) => nativeMethod);
  const cardFormRef = useRef(null);

  useEffect(() => {
    dispatch(getUserCards());
  }, [dispatch]);

  const onCloseHandler = useOnceCallback(useCallback(navigation.goBack, [navigation]));

  const updateDefaultCard = useCallback(
    (cardId: string) => {
      dispatch(setDefaultPaymentMethod(cardId));
    },
    [dispatch],
  );

  const onDelete = useCallback(
    (id: string) => {
      dispatch(deleteCard(id));
    },
    [dispatch],
  );

  const addNewCard = useCallback(() => {
    cardFormRef?.current?.show();
  }, [cardFormRef]);

  const onRefreshHandler = useCallback(() => {
    dispatch(refreshCards());
  }, [dispatch]);

  const onSetNativePaymentAsDefault = useCallback(() => {
    if (nativePaymentMethod) {
      dispatch(setDefaultPaymentMethodType(toPaymentMethodType[nativePaymentMethod]));
    }
  }, [dispatch]);

  const paymentsListProps: IPaymentsListProps = {
    isRefreshing,
    defaultPaymentMethodType: default_payment_method_type,
    nativePaymentMethod,
    defaultCardId,
    payments,
    setNativePaymentAsDefault: onSetNativePaymentAsDefault,
    updateDefaultCard,
    onRefresh: onRefreshHandler,
    onDelete,
    addNewCard,
  };

  const couponsListProps: ICouponsListProps = {
    coupons,
  };

  return (
    <>
      <PaymentsScreen
        onClose={onCloseHandler}
        isLoading={isLoading}
        paymentsListProps={paymentsListProps}
        couponsListProps={couponsListProps}
        indexTab={params?.selectedIndex || 0}
      />
      <Portal>
        <NewCardForm ref={cardFormRef} />
      </Portal>
    </>
  );
};
