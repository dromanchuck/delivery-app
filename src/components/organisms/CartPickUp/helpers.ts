import { IWorkingHour } from 'core';
import { IWorkingHoursInfo, IWorkingHourTime } from 'core/types';

import moment from 'moment';
import 'moment-timezone';

const generateHandler = (startFrom: number = 0) => (_: number, index: number) => {
  const idx = startFrom + index;
  return idx >= 10 ? `${idx}` : `0${idx}`;
};

const generateCommon = (maxValue: number, startFrom: number, endTo: number) => {
  const resultArr = new Array(maxValue - startFrom).fill(0).map(generateHandler(startFrom));

  return resultArr.reduce((acc: string[], curr) => {
    if (Number(curr) <= endTo) {
      return [...acc, curr];
    }

    return acc;
  }, []);
};

export const generateMinutes = (startFrom: number, endTo: number) => generateCommon(60, startFrom, endTo);
export const generateHours = (startFrom: number, endTo: number) => generateCommon(24, startFrom, endTo);

export const sortByCurrentDay = (currentWeekDay: number, workingHours: IWorkingHoursInfo[]) => {
  const weekDay = moment.locale() === 'en' ? currentWeekDay : currentWeekDay + 1 === 7 ? 0 : currentWeekDay + 1;

  const firstPart = workingHours.slice(0, weekDay);
  const secondPart = workingHours.slice(weekDay, workingHours.length);

  return [...secondPart, ...firstPart].slice(0, 5);
};

export const getPickerRange = (
  workingHours: IWorkingHourTime[],
  activeDay: number,
  time_zone: string,
  preparationMinutes: number,
  selectedHours: number,
) => {
  if (!workingHours?.length) {
    return {
      generatedHours: generateHours(0, 24),
      generatedMinutes: generateMinutes(0, 59),
    };
  }

  const now = moment.tz(time_zone);
  const nowWithPrepTime = now.clone().add(preparationMinutes, 'minutes');

  const { opening_on, closing_on } = workingHours.reduce(
    (acc: IWorkingHourTime, curr, index) => {
      if (index === 0 && index === workingHours.length - 1) {
        return { closing_on: curr.closing_on, opening_on: curr.opening_on };
      }

      if (index === 0 && activeDay === 0) {
        const nowHours = nowWithPrepTime.hours();
        const [openHours] = curr.opening_on.split(':');

        if (nowHours > Number(openHours) && nowHours < Number(nowHours)) {
          return { ...acc, opening_on: now.format('HH:mm') };
        }

        return { ...acc, opening_on: curr.opening_on };
      }

      if (index === 0 && activeDay !== 0) {
        return { ...acc, opening_on: curr.opening_on };
      }

      if (index === workingHours.length - 1) {
        return { ...acc, closing_on: curr.closing_on };
      }

      return acc;
    },
    { opening_on: '00:00', closing_on: '00:00' },
  );

  const [openHours, openMinutes] = opening_on?.split(':') || [0, 0];
  const [closeHours, closeMinutes] = closing_on?.split(':') || [0, 0];

  const generatedHours = generateHours(
    Number(openHours),
    Number(openHours) === Number(closeHours) ? 23 : Number(closeHours),
  );

  const generatedMinutes =
    selectedHours === Number(openHours)
      ? generateMinutes(Number(openMinutes), 59)
      : selectedHours === Number(closeHours)
      ? generateMinutes(0, Number(closeMinutes))
      : generateMinutes(0, 59);

  if (activeDay === 0) {
    if (selectedHours === nowWithPrepTime.hours()) {
      const generatedHours = generateHours(
        Number(nowWithPrepTime.hours()),
        Number(openHours) === Number(closeHours) ? 23 : Number(closeHours),
      );

      const generatedMinutes = generateMinutes(nowWithPrepTime.minutes(), 59);

      return { generatedHours, generatedMinutes };
    }

    if (nowWithPrepTime.hours() < Number(openHours)) {
      const generatedHours = generateHours(Number(openHours), Number(closeHours));

      return { generatedHours, generatedMinutes };
    }

    if (selectedHours > nowWithPrepTime.hours() && selectedHours < Number(closeHours)) {
      const generatedHours = generateHours(
        Number(nowWithPrepTime.hours()),
        Number(openHours) === Number(closeHours) ? 23 : Number(closeHours),
      );

      return { generatedHours, generatedMinutes };
    }

    if (selectedHours === Number(closeHours)) {
      const generatedHours = generateHours(
        Number(nowWithPrepTime.hours()),
        Number(openHours) === Number(closeHours) ? 23 : Number(closeHours),
      );

      return { generatedHours, generatedMinutes };
    }
  }

  if (selectedHours === Number(closeHours) && closeHours === openHours && openHours === '00') {
    return { generatedHours, generatedMinutes };
  }

  if (selectedHours === Number(closeHours)) {
    return { generatedHours, generatedMinutes };
  }

  return { generatedHours, generatedMinutes };
};

export const getDayDiffFromNow = (pickUpDate: string, time_zone: string) => {
  const currentDay = moment.tz(time_zone);

  const selectedDay = moment(`${pickUpDate} ${currentDay.format('HH:mm')}`, 'DD/MM/YYYY HH:mm')
    .tz(time_zone)
    .clone()
    .add(2, 'hours');

  return selectedDay.diff(currentDay, 'days');
};

const mask = 'HH:mm';

export const formatWorkingHours = (workingHours: IWorkingHoursInfo[]) => {
  const newWorkingHours = workingHours.reduce(
    (acc: { workingHours: IWorkingHoursInfo[]; toNextDay: { closing_on: string; opening_on: string } | null }, wh) => {
      const newProviderActivity = wh.providerActivity.reduce((result: IWorkingHour[], currentWH: IWorkingHour) => {
        const openingOn = moment(currentWH.opening_on, mask);
        const closingOn = moment(currentWH.closing_on, mask);

        if (currentWH.closing_on === '00:00') {
          return [...result, { ...currentWH, closing_on: '23:59' }];
        }

        if (closingOn.isBefore(openingOn)) {
          acc.toNextDay = { closing_on: currentWH.closing_on, opening_on: '00:00' };

          return [...result, { ...currentWH, closing_on: '23:59' }];
        }

        return [...result, currentWH];
      }, []);

      if (acc.toNextDay) {
        return {
          toNextDay: null,
          workingHours: [...acc.workingHours, { ...wh, providerActivity: [acc.toNextDay, ...newProviderActivity] }],
        };
      }

      return { ...acc, workingHours: [...acc.workingHours, { ...wh, providerActivity: newProviderActivity }] };
    },
    { workingHours: [], toNextDay: null },
  );

  return newWorkingHours.workingHours;
};
