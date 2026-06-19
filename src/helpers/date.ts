import moment from 'moment';
import 'moment/locale/de';
import 'moment/locale/en-gb';
import 'moment-timezone';

export const getTimeFromNow = (time: string, locale: string) => {
  const time_zone = moment.tz.guess();
  const currentMoment = moment(time).tz(time_zone);
  const newLoc = currentMoment.locale(locale);
  return newLoc.fromNow();
};

export const timeFormatter = (value: number) => {
  return value >= 10 ? value : `0${value}`;
};
