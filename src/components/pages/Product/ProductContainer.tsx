import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Alert } from 'react-native';
import { useTranslation } from 'react-i18next';

import { IState, IProduct, IProductWithProviderInfo } from 'core';
import { Product } from './Product';

interface IParams {
  providerId: number;
  productId: number;
  categoryName: string;
  providerName: string;
  phone: string;
  maxOrderAmount: number;
  ordersStopped: boolean;
}

interface IProps {
  route: {
    params: IParams;
  };
}

export const ProductContainer = ({ route: { params } }: IProps) => {
  const { providerId, productId, providerName, phone, maxOrderAmount, ordersStopped } = params;
  const products = useSelector(({ productsDetails: { products } }: IState) => Object.values(products));
  const { t } = useTranslation('productDetailes');
  const error = useSelector(({ productsDetails: { error } }: IState) => error);

  useEffect(() => {
    if (error?.message === 'Unfortunately this product is currently not available') {
      Alert.alert(t(error.message));
      return;
    }
  }, [error, t]);

  const preparedProducts: IProductWithProviderInfo[] =
    products &&
    products.map((product) => ({
      ...product,
      providerId,
      providerName,
    }));

  const currentProduct = products && products.find(({ id }: IProduct) => productId === id);

  return currentProduct ? (
    <Product
      products={preparedProducts as IProductWithProviderInfo[]}
      currentProduct={currentProduct}
      phone={phone}
      maxOrderAmount={maxOrderAmount}
      ordersStopped={ordersStopped}
    />
  ) : null;
};
