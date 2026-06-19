import React from 'react';
import { useSelector } from 'react-redux';

import { selectCartProviders } from 'selectors';
import { ProductCard } from './ProductCard';

export const ProductsList = () => {
  const providers = useSelector(selectCartProviders);

  return providers?.products?.length !== 0 ? (
    <>
      {providers?.products?.map((product) => {
        const { productId, extras } = product;

        return <ProductCard key={`${productId}${JSON.stringify(extras)}`} productId={productId} extras={extras} />;
      })}
    </>
  ) : null;
};
