import React from 'react';

import { useTranslation } from 'react-i18next';

import { CurrencyType } from 'core/types';

import { IProduct } from 'core';
import { ProductCardComponent, ProductCardTheme } from './ProductCardComponent';

interface IProps extends IProduct {
  id: number;
  searchText?: string;
  ordersStopped: boolean;
  onPressHandler: () => void;
  onPricePressHandler: () => void;
}

export const ProductCardRatings = (props: IProps) => {
  const { t } = useTranslation('productCard');

  const {
    productName,
    rating = { score: 0, score_counter: 0 },
    price,
    logo_url,
    likes,
    description,
    available,
    currency,
    onPressHandler,
    ordersStopped,
    user_rating,
    product_price,
  } = props as IProps;

  const currencyIcon = CurrencyType[currency];

  const tagsProps = {
    score: Number(rating?.score.toFixed(1)),
    likes,
  };

  const availableToOrder = ordersStopped ? false : available;

  const propsProduct = {
    searchText: '',
    onPressHandler,
    logo_url,
    productName,
    description,
    tagsProps,
    currency,
    price,
    currencyIcon,
    available,
    t,
    mode: ProductCardTheme.ratings,
    user_rating,
    product_price,
    availableToOrder,
  };

  return <ProductCardComponent {...propsProduct} />;
};
