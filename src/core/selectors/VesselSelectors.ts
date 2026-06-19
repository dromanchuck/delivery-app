import { IVessel, IVesselInfo } from 'core';
import moment from 'moment';
import { createSelector } from 'reselect';

import { IState } from '../types';

const getIndicatorInfo = (vessel: IVessel | IVesselInfo) => {
  const now = moment();
  const expiredOn = moment(vessel?.expiring_on);
  const rentedOn = moment(vessel?.rented_on);

  const allPeriodRent = expiredOn.diff(rentedOn, 'days');

  const daysRemaining = expiredOn.set({ hour: 0, minute: 0, second: 0 }).add(1, 'days').diff(now, 'days');
  const indicator = (allPeriodRent - daysRemaining) / allPeriodRent;

  return {
    daysRemaining: vessel?.rented_on && daysRemaining >= 0 ? daysRemaining : 0,
    indicator: vessel?.rented_on && daysRemaining >= 0 ? indicator : 1,
  };
};

export const selectVessels = createSelector(
  ({ vessels }: IState) => vessels,
  ({ vessels }) => {
    return vessels.map((vessel) => {
      const { daysRemaining, indicator } = getIndicatorInfo(vessel);

      return {
        ...vessel,
        daysRemaining,
        indicator,
      };
    });
  },
);

export const selectCurrentVessel = createSelector(
  ({ vessels }: IState) => vessels,
  ({ currentVessel }) => {
    if (currentVessel) {
      const { daysRemaining, indicator } = getIndicatorInfo(currentVessel);
      return {
        ...currentVessel,
        daysRemaining,
        indicator,
      };
    }

    return currentVessel;
  },
);

export const selectVesselIsLoading = createSelector(
  ({ vessels }: IState) => vessels,
  ({ isLoading }) => isLoading,
);

export const selectVesselIsRefreshing = createSelector(
  ({ vessels }: IState) => vessels,
  ({ isRefreshing }) => isRefreshing,
);
