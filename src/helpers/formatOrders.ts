import { IOrder } from 'core';
import { PreparationStatuses } from 'core/types';

interface IMonthNames {
  [key: number]: string;
}

export const monthsWords: IMonthNames = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

interface IOrdersFormattedAccumulator {
  [year: string]: {
    [month: string]: [];
  };
}

const activeOrdersArr = new Set([
  PreparationStatuses.DRAFT,
  PreparationStatuses.ACCEPTED,
  PreparationStatuses.FINISHED,
  PreparationStatuses.PREPARING,
  PreparationStatuses.NEW,
]);

export const formatOrders = (ordersData: IOrder[]) => {
  return ordersData
    ? ordersData.reduce((acc: IOrdersFormattedAccumulator, curr) => {
        const { pickup_time, status } = curr;

        if (activeOrdersArr.has(status)) {
          return acc;
        }

        const currentDate = new Date(pickup_time);
        const year = currentDate.getFullYear();
        const month = monthsWords[currentDate.getMonth()];

        if (!acc[year]) {
          acc[year] = {};
        }

        if (!acc[year][month]) {
          acc[year][month] = [];
        }

        return {
          ...acc,
          [year]: {
            ...acc[year],
            [month]: [...acc[year][month], curr],
          },
        };
      }, {})
    : {};
};

export const filterOrders = (orders: IOrder[]) => {
  return orders ? orders.filter(order => activeOrdersArr.has(order.status)) : [];
};
