import React, { useCallback } from 'react';
import { Keyboard } from 'react-native';
import { useSelector } from 'react-redux';

import { useNavigation } from '@react-navigation/core';
import { useTranslation } from 'react-i18next';

import { CurrencyType } from 'core/types';

import { IProduct, IProvider } from 'core';
import { selectCurrentProduct, selectCurrentProvider } from 'selectors';
import { ProductCardComponent } from './ProductCardComponent';
import { SCREENS } from 'navigation';

interface IProps {
  categoryName: string;
  id: number;
  searchText?: string;
}

export const ProductCard = (props: IProps) => {
  const { id, searchText, categoryName } = props;
  const { t } = useTranslation('productCard');

  const navigation = useNavigation();
  const provider = useSelector(selectCurrentProvider) as IProvider;
  const currentProduct = useSelector(selectCurrentProduct(id, categoryName));

  const {
    productName,
    rating = { score: 0, score_counter: 0 },
    price,
    logo_url,
    likes,
    description,
    available,
    currency,
    product_price,
    vessel_settings,
    keywords,
    favorite,
  } = currentProduct as IProduct;

  const {
    infoStopAcceptingOrders: { ordersStopped },
  } = provider;

  const onPressHandler = useCallback(() => {
    navigation.navigate(SCREENS.Product, {
      productId: id,
      providerId: provider?.id,
      categoryName,
      providerName: provider?.name,
      phone: provider?.shop_phone,
      maxOrderAmount: provider?.max_order_amount,
      ordersStopped,
    });

    Keyboard.dismiss();
  }, [
    navigation,
    id,
    provider.id,
    provider.name,
    provider.max_order_amount,
    categoryName,
    ordersStopped,
    provider.shop_phone,
  ]);

  const currencyIcon = CurrencyType[currency];

  const tagsProps = {
    score: Number(rating?.score.toFixed(1)),
    likes,
    scoreCounter: Number(rating?.score_counter.toFixed(1)),
  };

  const availableToOrder = ordersStopped ? false : available;

  const propsProduct = {
    searchText,
    onPressHandler,
    logo_url,
    productName,
    description,
    tagsProps,
    currency,
    price,
    currencyIcon,
    availableToOrder,
    t,
    product_price,
    available,
    is_available_for_customer_package: vessel_settings?.is_available_for_customer_package,
    is_available_for_julienne_vessels: vessel_settings?.is_available_for_julienne_vessels,
    keywords,
    favorite,
  };

  return <ProductCardComponent {...propsProduct} />;
};
