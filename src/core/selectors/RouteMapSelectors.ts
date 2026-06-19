import { createSelector } from 'reselect';

import { IState } from '../types';
import { IRouteMap } from 'core';

export const selectProviderMapData = createSelector(
  ({ routeMap }: IState) => routeMap,
  ({ provider }: IRouteMap) => {
    return provider;
  },
);
