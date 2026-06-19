import { createSelector } from 'reselect';

import { IState } from '../types';

export const getFilters = createSelector(
  ({ filters }: IState) => filters,
  ({
    userPreparation,
    userRating,
    userSort,
    userIncompatible,
    userIsProvidersClosed,
    receiveTypes,
    reusableDishesOnly,
  }) => ({
    userPreparation,
    userRating,
    userSort,
    userIncompatible,
    userIsProvidersClosed,
    receiveTypes,
    reusableDishesOnly,
  }),
);

export const selectFilters = createSelector(
  ({ filters, auth }: IState) => ({ filters, auth }),
  ({
    filters: {
      userPreparation,
      userRating,
      userIncompatible,
      userSort,
      error,
      userIsProvidersClosed,
      reusableDishesOnly,
      receiveTypes,
    },
    auth: { authorized },
  }) => {
    const isAllSelected = Object.values(receiveTypes).every((item) => item);

    const counter = [
      !authorized ? false : userIncompatible,
      !userPreparation.all,
      !userRating.all,
      userIsProvidersClosed,
      reusableDishesOnly,
      !isAllSelected,
    ].reduce((acc, currentValue) => (currentValue ? acc + 1 : acc), 0);

    return {
      userPreparation,
      userRating,
      userSort,
      userIncompatible,
      filterCounter: counter,
      error,
      userIsProvidersClosed,
      reusableDishesOnly,
      receiveTypes,
    };
  },
);

export const selectFilterVisibility = createSelector(
  ({ filters }: IState) => filters,
  ({ modalIsVisible }) => modalIsVisible,
);
