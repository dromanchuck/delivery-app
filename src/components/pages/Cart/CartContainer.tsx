import React, { useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { equals } from 'ramda';

import { Alert } from 'react-native';
import { useTranslation } from 'react-i18next';

import { selectProductCountAndSum, selectCurrentPaymentMethod, selectIsGuest } from 'selectors';
import { resetCart, IExtraGroup, changeCartProductAmount } from 'core';
import { selectCartComment, selectIsPossibleVessels } from 'core/selectors/CartSelectors';
import { selectCartProviders } from 'selectors';
import { useCouponsError, useCartError } from 'hooks';

import { Cart } from './Cart';
import { Context } from './context';

interface IProps {
  navigation: any;
}

export const CartContainer = ({ navigation }: IProps) => {
  const providers = useSelector(selectCartProviders);
  const comment = useSelector(selectCartComment);
  const { currency, totalSum, grossSum } = useSelector(selectProductCountAndSum);
  const currentPaymentMethod = useSelector(selectCurrentPaymentMethod);
  const isGuest = useSelector(selectIsGuest);
  const isPossibleVessels = useSelector(selectIsPossibleVessels);

  const dispatch = useDispatch();
  const { t } = useTranslation('cart');

  useCouponsError();
  useCartError();

  const deleteCart = () => {
    Alert.alert(
      t('Remove Cart'),
      t('Are you sure?'),
      [
        {
          text: t('Cancel'),
          style: 'cancel',
        },
        {
          text: t('Ok'),
          onPress: () => {
            navigation.goBack();
            requestAnimationFrame(() => dispatch(resetCart()));
          },
        },
      ],
      { cancelable: false },
    );
  };

  const updateCartHandler = useCallback(
    ({
      providerId,
      productId,
      count,
      extras,
    }: {
      providerId: number;
      productId: number;
      count: number;
      extras: IExtraGroup[];
    }) => {
      const newProviders = {
        ...providers,
        isIncrementDisabled: false,
        products: providers.products.map(product => {
          const { count: currentCount, productId: currentId, extras: currentExtras } = product;
          const productCount = currentId === productId && equals(currentExtras, extras) ? count : currentCount;

          return {
            ...product,
            count: productCount,
          };
        }),
      };

      dispatch(changeCartProductAmount({ newProviders, providerId, currency, comment }));
    },
    [providers, currency],
  );

  const goToCheckOut = useCallback(() => {
    if (isGuest) {
      Alert.alert(t('Not available in guest mode'), t('Please sign in or create an account to place the order'), [
        { text: t('cancel'), onPress: () => {} },
        { text: t('Sign up'), onPress: () => navigation.navigate('Welcome', { fromCart: true }) },
      ]);

      return;
    }

    navigation.navigate('Checkout');
  }, [navigation, isGuest]);

  const deleteProductHandler = useCallback(
    (providerId: number, productId: number, extras: IExtraGroup[]) => {
      const filteredProducts = providers.products.filter(product => {
        return !(productId == product.productId && equals(product.extras, extras));
      });

      const newProviders = {
        ...providers,
        products: filteredProducts,
      };

      const isEmpty = newProviders.products?.length === 0;

      if (isEmpty) {
        navigation.goBack();
      }

      dispatch(changeCartProductAmount({ newProviders, providerId, currency }));
    },
    [providers, currency],
  );

  return (
    <Context.Provider value={{ deleteProduct: deleteProductHandler, updateCart: updateCartHandler }}>
      <Cart
        provider={providers}
        currency={currency}
        totalSum={totalSum}
        goBackHandler={navigation.goBack}
        paymentProvider={currentPaymentMethod ? currentPaymentMethod.brand : ''}
        grossSum={grossSum}
        isPossibleVessels={Boolean(isPossibleVessels)}
        goToCheckOut={goToCheckOut}
        deleteCart={deleteCart}
      />
    </Context.Provider>
  );
};
