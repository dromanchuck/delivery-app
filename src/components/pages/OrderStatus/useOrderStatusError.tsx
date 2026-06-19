import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Alert } from 'react-native';

import { selectUserOrderHistory } from 'core/selectors';
import { resetError } from 'core';

export const useOrderStatusError = () => {
  const { error } = useSelector(selectUserOrderHistory);
  const { t } = useTranslation('cart');
  const dispatch = useDispatch();

  useEffect(() => {
    if (error?.message === 'sold out') {
      Alert.alert(t('Warning'), t(`Sold out`));
      dispatch(resetError());
      return;
    }

    if (error?.response?.data?.message?.includes('Product is not found')) {
      Alert.alert(t('Warning'), t(`Sold out`));
      dispatch(resetError());
      return;
    }

    if (error?.response?.data?.message?.includes('You cannot abandon order')) {
      dispatch(resetError());
      Alert.alert(t('Warning'), t(`You cannot abandon order`));
      return;
    }

    if (error) {
      dispatch(resetError());
      setTimeout(() => Alert.alert(t('Warning'), t(`is closed at chosen pickup time, please change pickup time`)), 300);
    }
  }, [error]);
};
