import React, { useState, useCallback, useEffect, useContext, ReactNode } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { Alert } from 'react-native';

import { IState, CurrencyType } from 'core/types';
import { addToCart, IProduct, resetCart, setAllCartExtras } from 'core';
import { ProductOptions } from './ProductOptions';
import { getProductTotalSum, validateProductWithExtra } from 'helpers/cart';
import { ProductDetailsContext } from 'pages/Product/Product';

interface IProps {
  maxOrderAmount?: number;
  currentProduct?: IProduct;
  isCart?: boolean;
  ordersStopped?: boolean;
  children?: ReactNode;
}

export const ProductOptionsContainer = ({
  maxOrderAmount,
  currentProduct,
  ordersStopped,
  isCart,
  children,
}: IProps) => {
  const { t } = useTranslation('productOptions');
  const { t: tCommon } = useTranslation('common');

  const [count, setCount] = useState(currentProduct?.count || 1);
  const dispatch = useDispatch();
  const product = currentProduct;
  const navigation = useNavigation();
  const cartCurrency = useSelector(({ cart: { currency } }: IState) => currency);
  const error = useSelector(({ cart: { error } }: IState) => error);
  const context = useContext(ProductDetailsContext);
  const { showRequiredExtras, hideRequiredExtras, showRequired, selectedExtras } = context;

  const extras = currentProduct?.extraGroups;
  const isExtrasExist = extras && extras.length !== 0;
  const providers = useSelector(({ providers }: IState) => providers?.lists['All']?.providers);
  const currentProvider = providers?.find((provider) => provider.id === product?.providerId);
  const currentMaxOrderAmount = currentProvider?.max_order_amount || maxOrderAmount;

  const cartProviderTotalSum = useSelector(({ cart: { totalSum } }: IState) => totalSum || 0);
  const cartProvider = useSelector(({ cart: { providers } }: IState) => providers);

  useEffect(() => {
    if (error?.message.includes('fee')) {
      Alert.alert(tCommon('Something went wrong'));
    }
  }, [error, tCommon]);

  useEffect(() => {
    setCount(currentProduct?.count || 1);
  }, [setCount, currentProduct]);

  const decrementCount = useCallback(() => {
    const decrementedCount = count - 1;

    setCount(decrementedCount === 0 ? 1 : decrementedCount);
  }, [count, setCount]);

  const incrementCount = useCallback(() => {
    const currentTotalSum = getProductTotalSum(product?.price, count + 1, selectedExtras) + cartProviderTotalSum;
    const sum = `${currentMaxOrderAmount} ${CurrencyType[product?.currency]}`;

    if (currentTotalSum > currentMaxOrderAmount) {
      Alert.alert(
        t('Warning'),
        `${t('You can’t add this product, because the total sum of your shopping cart exceeds the allowed value of', {
          sum,
        })}`,
      );

      return;
    }

    setCount(count + 1);
  }, [count, setCount]);

  const addToCartHandler = () => {
    const currentTotalSum =
      cartProvider?.providerId === currentProduct?.providerId || !cartProvider?.providerId
        ? getProductTotalSum(product?.price, count, selectedExtras) + cartProviderTotalSum
        : getProductTotalSum(product?.price, count, selectedExtras);

    const sum = `${currentMaxOrderAmount} ${CurrencyType[product?.currency]}`;

    if (currentTotalSum > currentMaxOrderAmount) {
      Alert.alert(
        t('Warning'),
        `${t('You can’t add this product, because the total sum of your shopping cart exceeds the allowed value of', {
          sum,
        })}`,
      );

      return;
    }

    if (product && product.providerId && product.providerName) {
      const { id: productId, currency, logo_url } = product;
      const { isValid } = validateProductWithExtra(selectedExtras, extras, isExtrasExist);

      if (!isValid) {
        if (showRequired) {
          hideRequiredExtras();
        }

        requestAnimationFrame(() => showRequiredExtras());
        return;
      }

      const selectedExtrasWithoutEmptyGroup = selectedExtras.filter((item) => item.extras.length);

      const addToCartAction = () =>
        dispatch(
          isCart
            ? setAllCartExtras({
                count,
                productId,
                selectedExtras: selectedExtrasWithoutEmptyGroup,
                defaultExtras: currentProduct?.defaultExtras,
              })
            : addToCart({
                productId,
                count,
                imageUrl: logo_url,
                extras: selectedExtrasWithoutEmptyGroup,
                productTotalSum: currentTotalSum,
                ...product,
              }),
        );

      if (cartCurrency && cartCurrency !== currency) {
        Alert.alert(
          t('Warning'),
          t('changeCurrency', {
            cartCurrency,
            currency,
          }),
          [
            {
              text: t('No'),
              style: 'cancel',
            },
            {
              text: t('Yes'),
              onPress: () => {
                dispatch(resetCart());
                addToCartAction();
                navigation.goBack();
              },
            },
          ],
          { cancelable: false },
        );

        return;
      }

      addToCartAction();
      navigation.goBack();
    }
  };

  const totalPrice = getProductTotalSum(product?.price, count, selectedExtras);

  return (
    <ProductOptions
      incrementScore={incrementCount}
      decrementScore={decrementCount}
      count={count}
      addToCartHandler={addToCartHandler}
      price={totalPrice}
      currency={product?.currency}
      isIncrementDisabled={false}
      available={product?.available}
      nonAvailableReason={product?.nonAvailableReason}
      ordersStopped={currentProvider?.infoStopAcceptingOrders?.ordersStopped || ordersStopped}
      productName={currentProduct?.productName}>
      {children}
    </ProductOptions>
  );
};
