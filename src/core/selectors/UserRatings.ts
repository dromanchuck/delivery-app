import { createSelector } from 'reselect';

import { IState } from '../types';

export const selectUserRatings = createSelector(
  ({ ratings }: IState) => ratings,
  ({
    products: { content: products, page: pageProducts, totalPages: totalPagesProducts },
    providers: { content: providers, page: pageProviders, totalPages: totalPagesProviders },
    refreshing,
    isInactiveShop,
  }) => ({
    providers,
    pageProviders,
    totalPagesProviders,
    products,
    pageProducts,
    totalPagesProducts,
    refreshing,
    isLoading: providers === null,
    isLoadingProducts: products === null,
    isInactiveShop,
  }),
);
