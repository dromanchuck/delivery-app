import { createSelector } from 'reselect';

import { IState } from '../types';

export const selectRatingsProducts = createSelector(
  ({ ratings }: IState) => ratings,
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

export const selectOrdersToRate = createSelector(
  ({ ratings }: IState) => ratings,
  ({ providers }) => {
    const content = providers?.content || [];

    const filteredContent = content.filter((provider) => provider.can_be_rated);

    return filteredContent;
  },
);
