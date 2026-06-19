import { createSelector } from 'reselect';

import { IState } from '../types';

export const selectUserHabits = createSelector(
  ({ user }: IState) => user,
  ({ userHabits }) => userHabits,
);

export const selectIsGuest = createSelector(
  ({ auth }: IState) => auth,
  ({ authorized }) => !authorized,
);

export const selectIsAfterRegistartion = createSelector(
  ({ auth }: IState) => auth,
  ({ isAfterRegistration }) => isAfterRegistration,
);
