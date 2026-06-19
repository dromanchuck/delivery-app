import { createSelector } from 'reselect';

import { IState } from '../types';

export const selectUserFavorites = createSelector(
  ({ favorites }: IState) => favorites,
  ({
    products: { content: products, page: pageProducts, totalPages: totalPagesProducts },
    providers: { content: providers, page: pageProviders, totalPages: totalPagesProviders },
    refreshing,
  }) => ({
    providers,
    pageProviders,
    totalPagesProviders,
    products,
    pageProducts,
    totalPagesProducts,
    refreshing,
    isLoading: providers === null,
  }),
);

export const selectUserFavoritesProducts = createSelector(
  ({ favorites }: IState) => favorites,
  ({
    products: { content: products, page: pageProducts, totalPages: totalPagesProducts },
    providers: { content: providers, page: pageProviders, totalPages: totalPagesProviders },
    refreshing,
  }) => ({
    providers,
    pageProviders,
    totalPagesProviders,
    products,
    pageProducts,
    totalPagesProducts,
    refreshing,
    isLoading: products === null,
  }),
);