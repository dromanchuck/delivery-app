import { createSelector } from 'reselect';

import { IState } from '../types';

export const selectDashboardStatistics = createSelector(
  ({ user }: IState) => user,
  ({ statistics }) => {
    return statistics
      ? statistics
      : {
          ratings_count: 0,
          recommendations: 0,
          reduced_waste: 0,
          tips: 0,
        };
  },
);
