import moment from 'moment';
import 'moment-timezone';
const roundTo = require('round-to');
import i18next from 'i18next';

import { IExtraGroup } from 'core/reducers/ProductsDetailsReducer';
import { IAddress, ICartProduct, IWorkingHours } from 'core';
import { defWeek, isOpenProviderSelectedTime, prepareWorkingHours } from 'helpers';
import { sortByCurrentDay } from 'organisms/CartPickUp/helpers';

export const getProductTotalSum = (price: number, count: number, extras?: IExtraGroup[]) => {
  if (extras?.length) {
    const extrasPrice = extras.reduce((acc, curr) => {
      const { extras } = curr;

      const totalGroupPrice = extras.reduce(
        (sum, extra) =>
          extra.count || typeof extra.count === 'number' ? sum + extra.price * extra.count : sum + extra.price,
        0,
      );

      return acc + totalGroupPrice;
    }, 0);

    const sum = (price + extrasPrice) * count * 100;
    const roundedSum = roundTo(sum, 0);

    return roundedSum / 100;
  }

  return price * count;
};

export const validateProductWithExtra = (
  selectedExtra: IExtraGroup[],
  extras: IExtraGroup[],
  isModificationExists: boolean,
) => {
  if (isModificationExists) {
    const fullExtras: IExtraGroup[] = extras?.map((extra) => {
      const { id } = extra.extraGroup;
      const foundSelectedExtra = selectedExtra.find((item) => item.extraGroup.id === id);

      if (foundSelectedExtra) {
        return { extraGroup: extra.extraGroup, extras: foundSelectedExtra.extras };
      }

      return { extraGroup: extra.extraGroup, extras: [] };
    });

    const extraValidated = fullExtras.reduce((acc: boolean[], current: IExtraGroup) => {
      const {
        extraGroup: { count_items_to_select, is_required },
        extras,
      } = current;

      const length = extras.reduce((acc, curr) => acc + (curr?.count || 1), 0);

      if (is_required && count_items_to_select === length) {
        return [...acc, true];
      }

      if (!is_required && length <= count_items_to_select) {
        return [...acc, true];
      }

      return [...acc, false];
    }, []);

    const isValid = extraValidated.every((item) => item);

    return { isValid, validationArr: extraValidated };
  }

  return { isValid: true, validationArr: [] };
};

export const getTimeDiff = (nowTime: string, pickUpTime: string, pickUpDate: string) => {
  const now = moment(nowTime, 'HH:mm');
  const pickUp = moment(pickUpTime + ' ' + pickUpDate, 'HH:mm DD/MM/YYYY');

  return pickUp.diff(now, 'minutes');
};

export const checkIsValidExtra = (isRequired: boolean, countItemsToSelect: number, extrasCount: number) => {
  if (isRequired && countItemsToSelect === extrasCount) {
    return true;
  }

  if (!isRequired && extrasCount >= 0 && countItemsToSelect <= extrasCount) {
    return true;
  }

  return false;
};

export function formatAddress(address: IAddress): { title: string; subtitle: string } {
  const { firstName, secondName, company, address1, address2, floor, zipCode, city } = address;
  const addressFieldTitle = `${firstName} ${secondName}${company ? ` (${company})` : ''}`;

  const addressFieldSubtitle = `${address1},${address2 ? ` ${address2},` : ''}${
    floor ? ` ${i18next.t('cart:Floor')}: ${floor},` : ''
  } ${zipCode}, ${city}`;

  return { title: addressFieldTitle, subtitle: addressFieldSubtitle };
}

export function getDefaultPickupTime({
  time_zone,
  working_hours,
  preparation_time,
  additionalTime = 0,
}: {
  time_zone: string;
  working_hours: IWorkingHours[];
  preparation_time?: string;
  additionalTime?: number;
}) {
  const currentTime = moment.tz(time_zone);
  const [hours, minutes] = preparation_time ? preparation_time.split(':') : [0, 0];
  const preparationMinutes = Number(minutes) + Number(hours) * 60 + additionalTime;
  const startTime = currentTime.clone().add(preparationMinutes, 'minutes');

  const {
    workingHours,
    workingHoursCurrentInfo: { statusTime, nameDay, nextOpeningOn, statusText },
  } = prepareWorkingHours(working_hours, time_zone);

  const isOpen = isOpenProviderSelectedTime(workingHours, startTime, time_zone);

  if (!isOpen && nextOpeningOn) {
    const opening_on = moment(nextOpeningOn, 'HH:mm');
    const pickUpTime = opening_on.clone().add(preparationMinutes, 'minutes');

    return {
      pickUpTime: pickUpTime.format('HH:mm'),
      pickUpDate: currentTime.format('DD/MM/YYYY'),
    };
  }

  if (!isOpen && typeof statusTime === 'number' && statusText === 'Close in') {
    const weekday = i18next.language === 'en' ? currentTime.weekday() - 1 : currentTime.weekday();
    const currentWeekday = weekday + 1 > 6 ? 0 : weekday + 1;
    const possibleRange = sortByCurrentDay(currentWeekday, workingHours);

    const nextOpening = possibleRange.find((item, index) => index > 0 && item?.providerActivity.length > 0);
    const nextOpeningIndex = possibleRange.findIndex((item, index) => index > 0 && item?.providerActivity.length > 0);

    if (nextOpening && nextOpeningIndex) {
      const pickUpDate = currentTime.clone().add(nextOpeningIndex, 'days');

      return {
        pickUpDate: pickUpDate.format('DD/MM/YYYY'),
        pickUpTime: nextOpening?.providerActivity[0]?.opening_on || '00:00',
      };
    }
  }

  if (!isOpen && !nameDay && statusTime && (statusText === 'Open at' || statusText === 'Open in')) {
    if (typeof statusTime === 'number') {
      return {
        pickUpTime: currentTime
          .clone()
          .add(statusTime + additionalTime, 'minutes')
          .format('HH:mm'),
        pickUpDate: currentTime.format('DD/MM/YYYY'),
      };
    }

    const status = moment(statusTime, 'HH:mm');
    const pickUpTime = status.clone().add(additionalTime, 'minutes').format('HH:mm');

    return { pickUpTime, pickUpDate: currentTime.format('DD/MM/YYYY') };
  }

  if (isOpen) {
    return { pickUpTime: startTime.format('HH:mm'), pickUpDate: currentTime.format('DD/MM/YYYY') };
  }

  if (nameDay) {
    const defIndex = defWeek.findIndex((weekDay) => weekDay.nameDay === nameDay);
    const weekday = i18next.language === 'en' ? currentTime.weekday() - 1 : currentTime.weekday();

    const currentWeekday = weekday + 1 > 6 ? 0 : weekday + 1;
    const diff = defIndex - currentWeekday < 0 ? defIndex - currentWeekday + 7 : defIndex - currentWeekday;

    const startDate = currentTime.clone().add(diff, 'day');
    const status = moment(statusTime, 'HH:mm');
    const pickUpTime = status.clone().add(additionalTime, 'minutes').format('HH:mm');

    return { pickUpTime, pickUpDate: startDate.format('DD/MM/YYYY') };
  }

  return { pickUpTime: startTime.format('HH:mm'), pickUpDate: currentTime.format('DD/MM/YYYY') };
}

export const getProductCount = (products: ICartProduct[] = []) =>
  products.reduce((result, product) => (product.count ? result + product.count : result + 1), 0) || 0;
