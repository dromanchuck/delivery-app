import { createSelector } from 'reselect';

import { IState } from '../types';

export const getProfile = createSelector(
  ({ auth }: IState) => auth,
  (auth) => auth,
);

export const selectPhoneNumber = createSelector(
  ({ auth }: IState) => auth,
  ({ phone_number }) => phone_number,
);

export const selectDefaultAddress = createSelector(
  ({ auth }: IState) => auth,
  ({ address }) => address,
);
