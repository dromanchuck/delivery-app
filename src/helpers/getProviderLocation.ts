import { point, Units } from '@turf/helpers';
import distance from '@turf/distance';

import { IDistance } from 'core/types';

export const getProviderLocations = (from: number[], to: number[], units?: Units) => {
  const options = { units };
  const distanceNumber = Number(distance(point(from), point(to), options));

  if (distanceNumber < 1) {
    return { value: String(getRoundedMeters(distanceNumber * 1000)), unit: 'm' };
  }

  if (distanceNumber) {
    return { value: distanceNumber < 10 ? distanceNumber.toFixed(1) : distanceNumber.toFixed(0), unit: 'km' };
  }
};

export const getDistance = (distance: number): IDistance | null => {
  if (!distance) {
    return null;
  }
  const distanceKM: number = Number((distance / 1000).toFixed(1));

  if (distanceKM < 1) {
    return { value: String(getRoundedMeters(distance)), unit: 'm' };
  }

  if (distanceKM) {
    return { value: distanceKM < 10 ? distanceKM.toFixed(1) : distanceKM.toFixed(0), unit: 'km' };
  }

  return null;
};

export const getRoundedMeters = (distance: number) => {
  const distanceM = Number(distance);
  const remains = distanceM % 50;
  const integerPath = Math.trunc(distanceM / 50);
  if (integerPath === 0) {
    return 0;
  }
  const value = remains < 25 ? integerPath * 50 : (integerPath + 1) * 50;
  return value;
};

export const getDistanceFromTo = (from: number[], to: number[]) => {
  return Number(distance(point(from), point(to), 'meters')) * 1000;
};
