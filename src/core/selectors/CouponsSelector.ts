import { createSelector } from 'reselect';

import { IState } from '../types';

export const selectCoupons = createSelector(
  ({ coupons }: IState) => coupons,
  ({ coupons }) => coupons,
);
