import { createSelector } from 'reselect';

import { IState } from 'core';

export const selectCards = createSelector(
  ({ payments }: IState) => payments,
  ({ cards }) => cards,
);

export const selectDefaultCardId = createSelector(
  ({ payments }: IState) => payments,
  ({ defaultPayment }) => defaultPayment,
);

export const selectPaymentsLoading = createSelector(
  ({ payments }: IState) => payments,
  ({ loading }) => loading,
);

export const selectPaymentsRefreshing = createSelector(
  ({ payments }: IState) => payments,
  ({ refreshing }) => refreshing,
);

export const selectPaymentsSuccess = createSelector(
  ({ payments }: IState) => payments,
  ({ success }) => success,
);

export const selectedIsPaymentMethodAdded = createSelector(
  selectCards,
  selectDefaultCardId,
  (cards, defaultPayment) => {
    return Boolean(defaultPayment) || Boolean(cards && cards.length);
  },
);
