import { useTranslation } from 'react-i18next';
import { Image } from 'react-native-image-crop-picker';

import { IWorkingHours } from 'core';
import { allowedMimetype, maxImageSize } from 'assets/constants';
import moment from 'moment';
import 'moment-timezone';
import R from 'ramda';
import { IWorkingHoursCurrentInfo, IWorkingHoursInfo } from 'core/types';

export { formatOrders, monthsWords } from './formatOrders';

export { getTimeFromNow } from './date';

export { getProviderLocations } from './getProviderLocation';
export { sendToSupportEmail, sendToFeedbackEmail, sendToEmail } from './sendEmail';

export const validatePassword = (password: string) => password.length > 5;
export const validateName = (name: string) => name.length > 1;
export const validateEmail = (email: string) => {
  const reg = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  return reg.test(String(email).toLowerCase());
};

export const validatePhone = (phone: string) => {
  if (!Boolean(phone?.length)) {
    return true;
  }
  const phoneOnlyNumber = phone.replace(/\+/g, '');
  return phoneOnlyNumber.length >= 5;
};

export const getInitials = (firstName: string, lastName: string) => {
  const firstNameFirstLetter = firstName ? firstName.slice(0, 1).toUpperCase() : '';
  const lastNameFirstLetter = lastName ? lastName.slice(0, 1).toUpperCase() : '';

  return firstNameFirstLetter.concat(lastNameFirstLetter);
};

export const parseTime = (time: string) => {
  const [hours, minutes] = time.split(':');

  return Number(minutes) + Number(hours) * 60;
};

export const calculatePercentage = (value: number, weight: number) => {
  const percentage = (value * 100) / weight;
  return percentage.toFixed(0);
};

export const splitArrayToChunks = (arr: any[], len: number) => {
  const chunks = [];
  let i = 0;

  while (i < arr.length) {
    chunks.push(arr.slice(i, (i += len)));
  }

  return chunks;
};

export const isLastRow = (index: number, data: any[]) => index === data.length - 1;
export const isSingleRow = (data: any[]) => data.length === 1;
export const isFirstRow = (index: number) => index === 0;

enum WorkStatus {
  open = 'Open now',
  closed = 'Closed',
}

enum WorkInfo {
  open = 'Open at',
  close = 'Close at',
}

export const getTimesParams = (opening_on: string, closing_on: string) => {
  const [closingHours, closingMinutes] = closing_on.split(':');
  const [openingHours, openingMinutes] = opening_on.split(':');

  return { closingHours, closingMinutes, openingHours, openingMinutes };
};

export const isProviderOpen = (opening_on: string, closing_on: string, hours: number, minutes: number): boolean => {
  const format = 'hh:mm';

  const time = moment(`${hours >= 10 ? hours : `0${hours}`}:${minutes >= 10 ? minutes : `0${minutes}`}`, format),
    beforeTime = moment(opening_on, format),
    afterTime = moment(closing_on === '00:00' ? '23:59' : closing_on, format);

  if (afterTime.isAfter(beforeTime) && time.isSame(afterTime)) {
    return true;
  }

  if (time.isBetween(beforeTime, afterTime) || time.isSame(beforeTime) || time.isSame(afterTime)) {
    return true;
  }

  if (afterTime.isBefore(beforeTime)) {
    const newAfterTime = afterTime.clone().add(1, 'day');

    if (time.isBetween(beforeTime, newAfterTime) || time.isSame(beforeTime) || time.isSame(afterTime)) {
      return true;
    }
  }

  return false;
};

export const getStatus = (isOpen: boolean, opening_on: string, closing_on: string) => {
  const { t } = useTranslation('workingHours');

  return isOpen ? `${t(WorkInfo.close)} ${closing_on}` : `${t(WorkInfo.open)} ${opening_on}`;
};

export const validateAvatar = (image: Image): string | undefined => {
  const isMimeTypeAllowed = allowedMimetype.includes(image.mime);

  if (!isMimeTypeAllowed) {
    return 'Only png and jpg formats allowed';
  }

  if (image.size > maxImageSize) {
    return 'Image can not be more than 20 Mb';
  }
};

export const formatLang = (str: string) => {
  return str.toLowerCase().substr(0, 2);
};

export const languagesMap: { [key: string]: string } = {
  English: 'en',
  German: 'de',
};

export const correctedGerman = (language: string) => (language === 'German' ? 'Deutsch' : language);

export const getDayStatus = (closing_on: string, opening_on: string, hours: number, minutes: number) => {
  const isOpen = isProviderOpen(opening_on, closing_on, hours, minutes);
  const statusText = isOpen ? WorkStatus.open : WorkStatus.closed;

  return { isOpen, statusText };
};

export const dateFormatter = (closing_on: string, opening_on: string) => {
  if (closing_on === opening_on) {
    return 'All day';
  }
  return `${opening_on} - ${closing_on}`;
};

export const defWeek = [
  {
    day: 'SUNDAY',
    nameDay: 'Sun',
    weekDay: 0,
  },
  {
    day: 'MONDAY',
    nameDay: 'Mon',
    weekDay: 1,
  },
  {
    day: 'TUESDAY',
    nameDay: 'Tue',
    weekDay: 2,
  },
  {
    day: 'WEDNESDAY',
    nameDay: 'Wed',
    weekDay: 3,
  },
  {
    day: 'THURSDAY',
    nameDay: 'Thu',
    weekDay: 4,
  },
  {
    day: 'FRIDAY',
    nameDay: 'Fri',
    weekDay: 5,
  },
  {
    day: 'SATURDAY',
    nameDay: 'Sat',
    weekDay: 6,
  },
];

export const prepareDay = (fullDay: any, currentDate: any, plusDay: number) => {
  const { days, nameDay, day } = fullDay;

  const filledDay = days.length
    ? days.reduce(
        (acc, currentDay) => {
          const { closing_on, opening_on } = currentDay;

          const format = 'hh:mm';
          const openingOnFormatted = moment(opening_on, format);
          const closingOnFormatted = moment(closing_on === '00:00' ? '23:59' : closing_on, format);

          const providerActivityNextDay = openingOnFormatted.isAfter(closingOnFormatted)
            ? [...acc.providerActivityNextDay, { opening_on: '00:00', closing_on }]
            : acc.providerActivityNextDay;

          const providerActivityPrevDay =
            opening_on === '00:00' && opening_on !== closing_on
              ? [...acc.providerActivityPrevDay, { opening_on, closing_on }]
              : acc.providerActivityPrevDay;

          return {
            day,
            providerActivity: [...acc.providerActivity, { closing_on, opening_on }],
            providerActivityNextDay,
            providerActivityPrevDay,
            nextClosingOn: '',
            nextOpeningOn: '',
            isWorkInCurrentDay: true,
            nameDay,
          };
        },
        {
          day: '',
          providerActivity: [],
          providerActivityNextDay: [],
          providerActivityPrevDay: [],
          nextClosingOn: '',
          nextOpeningOn: '',
          isWorkInCurrentDay: false,
          nameDay: '',
        },
      )
    : {
        day,
        providerActivity: [],
        timetable: ['Сlosed'],
        providerActivityNextDay: [],
        providerActivityPrevDay: [],
        nextClosingOn: '',
        nextOpeningOn: '',
        isWorkInCurrentDay: false,
        nameDay,
      };

  const date = currentDate.clone().add(plusDay, 'days');
  const sortedTime: any = R.sortBy(R.prop('opening_on'))(filledDay.providerActivity);
  const timetable = sortedTime.map(({ closing_on, opening_on }: any) => dateFormatter(closing_on, opening_on));
  const is24h = Boolean(timetable.find((time: string) => time == 'All day'));
  return { ...filledDay, providerActivity: sortedTime, timetable, date: new Date(date).getDate(), is24h };
};

export const calculateNextClosingOn = ({ isOpen, accIsOpen, accNextClosingOn, closingOn, hours, minutes }: any) => {
  if (!accIsOpen && !isOpen) {
    return accNextClosingOn;
  }

  if (!accIsOpen && isOpen) {
    return closingOn;
  }

  if (accIsOpen && !isOpen) {
    return accNextClosingOn;
  }

  if (accIsOpen && isOpen) {
    const format = 'hh:mm';
    const closingOnFormatted = moment(closingOn, format);
    const accNextClosingOnFormatted = moment(accNextClosingOn, format);
    const nowTimeFormatted = `${hours}:${minutes}`;

    return closingOnFormatted.diff(nowTimeFormatted) > accNextClosingOnFormatted.diff(nowTimeFormatted)
      ? closingOn
      : accNextClosingOn;
  }
};

export const calculateNextOpeningOn = ({ isOpen, accIsOpen, accNextOpeningOn, openingOn, hours, minutes }: any) => {
  if (accIsOpen || isOpen) {
    return accNextOpeningOn;
  }

  const format = 'hh:mm';
  const openingOnFormatted = moment(openingOn, format);
  const accNextOpeningOnFormatted = moment(accNextOpeningOn, format);
  const nowTimeFormatted = moment(`${hours}:${minutes}`, format);

  if (!accNextOpeningOn && openingOnFormatted.isAfter(nowTimeFormatted)) {
    return openingOn;
  }

  if (accNextOpeningOn) {
    return openingOnFormatted.isAfter(nowTimeFormatted) &&
      openingOnFormatted.diff(nowTimeFormatted) < accNextOpeningOnFormatted.diff(nowTimeFormatted)
      ? openingOn
      : accNextOpeningOn;
  }
};

export const getWorkingHoursInfo = (day: any) => {
  return {
    isOpen: false,
    statusText: 'Open at',
    statusTime: day.providerActivity[0].opening_on,
    nameDay: day.nameDay,
  };
};

export const getWorkingHoursInfoCurrentDay = (
  isOpen: boolean,
  nextClosingOn: string,
  nextOpeningOn: string,
  { hours, minutes },
) => {
  const statusTime = isOpen ? nextClosingOn : nextOpeningOn;
  const format = 'hh:mm';

  const time = moment(`${hours}:${minutes}`, format),
    timeProvider = moment(statusTime, format);

  const timeDiffMinutes = Math.abs(time.diff(timeProvider, 'minutes'));
  const isLessHour = timeDiffMinutes < 60;

  const statusText = isLessHour
    ? {
        close: 'Close in',
        open: 'Open in',
      }
    : {
        close: 'Close at',
        open: 'Open at',
      };

  return {
    isOpen,
    statusText: isOpen ? statusText.close : statusText.open,
    statusTime: isLessHour ? timeDiffMinutes : statusTime,
    unit: isLessHour ? 'min' : '',
  };
};

const getWorkingHoursInactiveDay = ({ weekDay, sortedWeek }: any) => {
  const sortedWeekActiveDay = [...sortedWeek.slice(weekDay, 7), ...sortedWeek.slice(0, weekDay)];
  const firstNextActiveDay = sortedWeekActiveDay.find(({ isWorkInCurrentDay }) => isWorkInCurrentDay);
  const workingHoursCurrentInfo = getWorkingHoursInfo(firstNextActiveDay);

  return { workingHoursCurrentInfo, workingHours: sortedWeek };
};

const getCurrentDayInfo = (time_zone: string) => {
  const currentDate = moment.tz(time_zone);

  return {
    hours: currentDate.hours(),
    minutes: currentDate.minutes(),
    currentWeekDay: currentDate.day(),
    currentDate,
  };
};

const checkIsDST = (time_zone: string) => moment().tz(time_zone).isDST();

export const newTimeByTimezone = (time: string, time_zone: string) => {
  const isDST = checkIsDST(time_zone);

  const [h, m] = time.split(':');

  const newTime = moment
    .utc()
    .hours(Number(isDST ? Number(h) - 1 : h))
    .minutes(Number(m))
    .seconds(0)
    .tz(time_zone);

  const hours = newTime.hours() <= 9 ? `0${newTime.hours()}` : newTime.hours();
  const minutes = newTime.minutes() <= 9 ? `0${newTime.minutes()}` : newTime.minutes();

  return `${hours}:${minutes}`;
};

const prepareTimeByTimezone = (days: IWorkingHours[], time_zone: string) => {
  return days && days.length
    ? days.map(({ day, opening_on, closing_on }: IWorkingHours) => ({
        day,
        opening_on: newTimeByTimezone(opening_on, time_zone),
        closing_on: newTimeByTimezone(closing_on, time_zone),
      }))
    : [];
};

const prepareTimeWHByTimezone = (wh: IWorkingHours, time_zone: string) => {
  const { opening_on, day } = wh;
  const isDST = checkIsDST(time_zone);

  const nowTimeTZ = moment().tz(time_zone).format('Z');

  const hoursTZ = Number(nowTimeTZ.split(':')[0]);
  const openingoOn = Number(opening_on.split(':')[0]);
  const hoursSum = openingoOn + (isDST ? hoursTZ - 1 : hoursTZ);

  const currentDayIndex = defWeek.findIndex((currentDay) => currentDay.day === day);

  if (hoursSum >= 24) {
    const index = currentDayIndex === 6 ? 0 : currentDayIndex + 1;

    return {
      ...wh,
      day: defWeek[index].day,
    };
  }

  if (hoursSum < 0) {
    const index = currentDayIndex === 0 ? 6 : currentDayIndex - 1;

    return {
      ...wh,
      day: defWeek[index].day,
    };
  }

  return wh;
};

export const prepareWorkingHours = (
  working_hours: IWorkingHours[],
  time_zone: string,
): { workingHours: IWorkingHoursInfo[]; workingHoursCurrentInfo: IWorkingHoursCurrentInfo } => {
  const normalizeWH = working_hours?.map((wh) => {
    return prepareTimeWHByTimezone(wh, time_zone);
  });

  const { hours, minutes, currentWeekDay, currentDate } = getCurrentDayInfo(time_zone);
  const nextWeekDay = currentWeekDay === 6 ? 0 : currentWeekDay + 1;

  const sortedWeek = defWeek.map(({ day, nameDay, weekDay }, index) => {
    const workingDays = normalizeWH.filter((workingDay) => workingDay.day === day);
    const days = prepareTimeByTimezone(workingDays, time_zone);
    const preparedDay = prepareDay({ days, nameDay, weekDay, day }, currentDate, index);

    return preparedDay;
  });

  const prevWeekDay = !currentWeekDay ? 6 : currentWeekDay - 1;

  const commonProviderActivity = [
    ...sortedWeek[currentWeekDay].providerActivity,
    ...sortedWeek[prevWeekDay].providerActivityNextDay,
  ];

  if (commonProviderActivity.length) {
    const { isOpen, nextClosingOn, nextOpeningOn } = commonProviderActivity.reduce(
      (acc, { closing_on, opening_on }) => {
        const { isOpen } = getDayStatus(closing_on, opening_on, hours, minutes);

        const nextClosingOn = calculateNextClosingOn({
          isOpen,
          accIsOpen: acc.isOpen,
          accNextClosingOn: acc.nextClosingOn,
          closingOn: closing_on,
          hours,
          minutes,
        });

        const nextOpeningOn = calculateNextOpeningOn({
          isOpen,
          accIsOpen: acc.isOpen,
          accNextOpeningOn: acc.nextOpeningOn,
          openingOn: opening_on,
          hours,
          minutes,
        });

        return {
          isOpen: acc.isOpen ? acc.isOpen : isOpen,
          nextClosingOn,
          nextOpeningOn,
        };
      },
      {
        isOpen: false,
        nextClosingOn: null,
        nextOpeningOn: null,
      },
    );

    if (!isOpen && !nextClosingOn && !nextOpeningOn) {
      const { workingHoursCurrentInfo, workingHours } = getWorkingHoursInactiveDay({
        weekDay: nextWeekDay,
        sortedWeek,
      });

      return { workingHours, workingHoursCurrentInfo };
    }

    const workingHoursCurrentInfo = getWorkingHoursInfoCurrentDay(isOpen, nextClosingOn, nextOpeningOn, {
      hours,
      minutes,
    });

    return {
      workingHours: sortedWeek,
      workingHoursCurrentInfo: {
        ...workingHoursCurrentInfo,
        nextOpeningOn,
        is24h: sortedWeek[currentWeekDay]?.is24h,
        is24hNextDay: sortedWeek[nextWeekDay]?.is24h,
      },
    };
  }

  const { workingHoursCurrentInfo, workingHours } = getWorkingHoursInactiveDay({ weekDay: currentWeekDay, sortedWeek });

  return { workingHours, workingHoursCurrentInfo };
};

export const isOpenProviderSelectedTime = (workingHours, pickUpTime, time_zone) => {
  const nowDate = moment.tz(time_zone);
  const weekday = pickUpTime.weekday();
  const minutes = pickUpTime.minutes();
  const hours = pickUpTime.hours();
  const { hours: nowHours, minutes: nowMinutes } = getCurrentDayInfo(time_zone);

  const currentWeekDay = moment.locale() === 'en' ? weekday : weekday + 1 === 7 ? 0 : weekday + 1;
  const currentDay = workingHours[currentWeekDay];

  const format = 'hh:mm';
  const nowTime = nowDate.weekday() === currentWeekDay ? moment(`${nowHours}:${nowMinutes}`, format) : null;

  if (!currentDay?.providerActivity) {
    return false;
  }

  const { sortedTodayWH } = currentDay?.providerActivity.reduce(
    (acc, { closing_on, opening_on }) => {
      const openTime = moment(opening_on, format),
        closeTime = moment(closing_on === '00:00' ? '23:59' : closing_on, format);

      if (openTime.isAfter(closeTime) && closeTime.isAfter(moment('00:00', format))) {
        return {
          ...acc,
          sortedTodayWH: [...acc.sortedTodayWH, { closing_on: moment('23:59', format), opening_on: openTime }],
          sortedTomorrowWH: [...acc.sortedTomorrowWH, { closing_on: closeTime, opening_on: moment('00:00', format) }],
        };
      }

      if ((nowTime && nowTime.isBefore(openTime)) || !nowTime) {
        return {
          ...acc,
          sortedTodayWH: [...acc.sortedTodayWH, { closing_on: closeTime, opening_on: openTime }],
        };
      }

      if (nowTime && nowTime.isAfter(openTime) && nowTime.isBetween(openTime, closeTime)) {
        return {
          ...acc,
          sortedTodayWH: [...acc.sortedTodayWH, { closing_on: closeTime, opening_on: nowTime }],
        };
      }

      return acc;
    },
    { sortedTodayWH: [], sortedTomorrowWH: [] },
  );

  const foundActiveTodayTime = sortedTodayWH.find(({ closing_on, opening_on }) =>
    isProviderOpen(opening_on, closing_on, hours, minutes),
  );

  return Boolean(foundActiveTodayTime);
};
