import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Alert } from 'react-native';
import { useIsFocused, useNavigation } from '@react-navigation/core';

import { selectCartProviders, selectCreateOrderStatus, selectProductCountAndSum } from 'core/selectors';
import { CurrencyType } from 'core/types';
import { resetError, resetCart } from 'core';

export const useCartError = () => {
  const { error } = useSelector(selectCreateOrderStatus);
  const provider = useSelector(selectCartProviders);
  const { currency } = useSelector(selectProductCountAndSum);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const isFocused = useIsFocused();

  const { t } = useTranslation('cart');

  const resetErrorAction = () => requestAnimationFrame(() => dispatch(resetError()));

  useEffect(() => {
    if (error && error.message && isFocused) {
      const { message, resource_key } = error;

      const sum = `${provider?.max_order_amount} ${currency && CurrencyType[currency]}`;

      if (message === 'Order amount is too big.') {
        Alert.alert(
          t('Warning'),
          `${t('You can’t add this product, because the total sum of your shopping cart exceeds the allowed value of', {
            sum,
          })}`,
        );

        resetErrorAction();
        return;
      }

      if (message.includes('Shop is offline')) {
        Alert.alert(t('Warning'), t('Temporarily closed, come back later'));
        resetErrorAction();
        return;
      }

      if (message.includes('authenticate_paypal')) {
        Alert.alert(t('Warning'), t('Your card authentification has failed! Please try again'));
        resetErrorAction();
        return;
      }

      if (message.includes('unavailable at chosen pickup time.')) {
        const providerId = message.match(/\d+/);

        if (providerId && providerId[0]) {
          const [preparationHours, preparationMinutes] = provider?.preparation_time
            ? provider?.preparation_time.split(':')
            : [0, 0];
          Alert.alert(
            t('Warning'),
            t(`needMoreTime`, { minutes: Number(preparationHours) * 60 + Number(preparationMinutes) }),
          );
          resetErrorAction();
          return;
        }

        Alert.alert(t('Warning'), t('Unable to create an order, change pickup time, please'));
        resetErrorAction();
        return;
      }

      if (message.includes('is closed at chosen pickup time, please change pickup time')) {
        Alert.alert(t('Warning'), t(`${message}`));
        resetErrorAction();
        return;
      }

      if (message.includes('extra')) {
        Alert.alert(t('Warning'), t('Extras are not available'));
        resetErrorAction();
        return;
      }

      if (message.includes('declined') || message.includes('insufficient funds')) {
        Alert.alert(t('Warning'), `${t('Your card was declined')}`);
        resetErrorAction();
        return;
      }

      if (message === 'Cannot create order with this card, please change payment method') {
        Alert.alert(t('Warning'), t('Cannot create order with this card, please change payment method'));
        resetErrorAction();
      }

      if (resource_key === 'INVENTORY_TRACKING_PRODUCT_NOT_AVAILABLE') {
        const allProduct = provider?.products || [];
        const productId = error?.message.replace(/[^0-9]/g, '');

        const product = allProduct.find(product => product.productId === Number(productId));

        Alert.alert(t('Warning'), `${product?.productName} ${t(`is not available`)}`);
        resetErrorAction();
        return;
      }

      if (resource_key === 'NOT_FOUND_PRODUCT') {
        Alert.alert(
          t('Warning'),
          t('Oops, at this very moment one of the products you’ve selected has been removed from the menu'),
          [
            {
              text: 'Ok',
              onPress: () => {
                navigation.navigate('ProvidersNavigator');

                dispatch(resetCart());
              },
            },
          ],
        );
      }

      if (message === 'Your card does not support this type of purchase.') {
        Alert.alert(t('Warning'), `${t('Your card was declined')}`);
        resetErrorAction();
        return;
      }
    }
  }, [error]);
};
