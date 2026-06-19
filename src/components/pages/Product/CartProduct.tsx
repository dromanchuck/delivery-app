import React from 'react';
import { useSelector } from 'react-redux';
import { equals } from 'ramda';

import { IExtraGroup, IState } from 'core';
import { Product } from './Product';

interface IProps {
  route: {
    params: { productId: number; defaultExtras: IExtraGroup[] };
  };
}

export const CartProduct = ({ route: { params } }: IProps) => {
  const { productId, defaultExtras } = params;

  const productsInCart = useSelector(({ cart: { providers } }: IState) => providers?.products);
  const provider = useSelector(({ cart: { providers } }: IState) => providers);

  const currentProduct = productsInCart?.find(
    (product) => product.productId === productId && equals(defaultExtras, product?.defaultExtras),
  );

  return (
    <Product
      currentProduct={currentProduct}
      phone={provider?.shop_phone}
      maxOrderAmount={provider?.max_order_amount}
      isCart={true}
    />
  );
};
