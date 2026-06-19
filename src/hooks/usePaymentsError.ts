import { useEffect } from 'react';
import { Alert } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';

import { IState, resetCardsRequestStatus } from 'core';

export const usePaymentsError = () => {
  const error: any = useSelector(({ payments }: IState) => payments.error);
  const dispatch = useDispatch();
  const { t } = useTranslation('newCardForm');

  useEffect(() => {
    if (error?.message?.includes('same payment')) {
      Alert.alert(t('Warning'), t('This card has already been added'));
      dispatch(resetCardsRequestStatus());
      return;
    }

    if (error?.error?.message?.includes('year')) {
      Alert.alert(t('Warning'), t('Your card expiration year is invalid'));
      dispatch(resetCardsRequestStatus());
      return;
    }

    if (error?.error?.message?.includes('month')) {
      Alert.alert(t('Warning'), t('Your card expiration month is invalid'));
      dispatch(resetCardsRequestStatus());
      return;
    }

    if (error?.error?.message?.includes('incorrect')) {
      Alert.alert(t('Warning'), t('Your card number is incorrect'));
      dispatch(resetCardsRequestStatus());
      return;
    }

    if (
      error?.message?.includes('declined') ||
      error?.message?.includes('processing') ||
      error?.error?.message?.includes('supported')
    ) {
      Alert.alert(t('Warning'), t('Your card was declined'));
      dispatch(resetCardsRequestStatus());
      return;
    }

    if (error?.error?.message?.includes('security code')) {
      Alert.alert(t('Warning'), t('Wrong CVC'));
      dispatch(resetCardsRequestStatus());
      return;
    }

    if (error?.message?.includes('expired')) {
      Alert.alert(t('Warning'), t('Your card is expired'));
      dispatch(resetCardsRequestStatus());
      return;
    }
  }, [error, dispatch, t]);
};
