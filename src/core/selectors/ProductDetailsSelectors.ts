import { IExtraGroup } from 'core';
import { equals } from 'ramda';
import { createSelector } from 'reselect';

import { IState } from '../types';

export const selectProductExtra = (productId: number) =>
  createSelector(
    ({ productsDetails }: IState) => productsDetails,
    ({ products }) => {
      return (products[productId] && products[productId].extraGroups) || [];
    },
  );

export const selectedCurrentProduct = createSelector(
  ({ productsDetails }: IState) => productsDetails,
  ({ products, currentProductId }) => {
    return products[currentProductId as number];
  },
);

export const selectCurrentProductId = createSelector(
  ({ productsDetails }: IState) => productsDetails,
  ({ currentProductId }) => {
    return currentProductId;
  },
);

export const selectIsExtrasLoading = createSelector(
  ({ productsDetails }: IState) => productsDetails,
  ({ isExtrasLoading }) => {
    return isExtrasLoading;
  },
);

export const selectSelectedExras = (
  productId: number,
  isCart: boolean,
  name: string,
  defaultSelectedExtras?: IExtraGroup[],
) =>
  createSelector(
    ({ productsDetails, cart: { providers } }: IState) => ({
      productsDetails,
      providers,
    }),
    ({ productsDetails, providers }) => {
      const selectedExtras = isCart
        ? providers.products.find((product) => {
            return product.productId === productId && equals(product.defaultExtras, defaultSelectedExtras);
          })?.defaultExtras
        : productsDetails?.products[productId]?.selectedExtras;

      return selectedExtras?.find(
        ({ extraGroup: { name: extraGroupName }, extras }) => extraGroupName === name && extras.length !== 0,
      );
    },
  );

export const selectExras = (productId: number, isCart: boolean, defaultSelectedExtras: IExtraGroup[]) =>
  createSelector(
    ({ productsDetails, cart: { providers } }: IState) => ({
      productsDetails,
      providers,
    }),
    ({ productsDetails, providers }) => {
      const selectedExtras = isCart
        ? providers.products.find(
            (product) => product.productId === productId && equals(product.defaultExtras === defaultSelectedExtras),
          )?.extraGroups
        : productsDetails?.products[productId]?.extraGroups;

      return selectedExtras || [];
    },
  );
