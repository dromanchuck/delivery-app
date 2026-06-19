import { createSelector } from 'reselect';

import { IState } from '../types';

export const selectFavoritesProducts = createSelector(
  ({ favorites }: IState) => favorites,
  ({ products }) => {
    return products.content?.map((product) => {
      const { provider_name: providerName, provider_id: providerId, ...rest } = product;

      return {
        ...rest,
        providerName,
        providerId,
        background_url: rest.background_url || rest.logo_url,
      };
    });
  },
);
