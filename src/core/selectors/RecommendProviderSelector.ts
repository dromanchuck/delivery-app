import { createSelector } from 'reselect';

import { IState } from '../types';

export const selectRecommendationProvider = createSelector(
  ({ recommendProvider }: IState) => recommendProvider,
  ({ form, potentialShopId }) => ({ form, potentialShopId }),
);

export const selectRecommendationSum = createSelector(
  ({ settings }: IState) => settings,
  ({ appSettings }) => {
    return {
      amount: appSettings?.find(({ name }) => name === 'RecommendShopRewardAmount')?.value,
      currency: appSettings?.find(({ name }) => name === 'RecommendShopCurrency')?.value,
    };
  },
);

export const selectRecommendationEnabled = createSelector(
  ({ settings }: IState) => settings,
  ({ appSettings }) => {
    const amount = appSettings?.find(({ name }) => name === 'RecommendShopRewardAmount')?.value;
    const switchValue = appSettings?.find(({ name }) => name === 'RecommendShopSwitch')?.value;
    return Boolean(Number(amount)) && switchValue !== 'false';
  },
);

export const selectRecommendationProviderStateForm = createSelector(
  ({ recommendProvider }: IState) => recommendProvider,
  ({ recommendation }) => recommendation,
);
