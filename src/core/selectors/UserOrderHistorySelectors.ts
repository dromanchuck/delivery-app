import { createSelector } from 'reselect';

import { IState } from '../types';
import { formatOrders, filterOrders } from 'helpers/formatOrders';

export const selectUserOrderHistory = createSelector(
  ({ orders }: IState) => orders,
  ({ orders, totalElements, totalPages, page, isRefreshing, ratedOrderSuccess, error }) => ({
    orders: formatOrders(orders),
    totalElements,
    totalPages,
    page,
    isRefreshing,
    ratedOrderSuccess,
    activeOrders: filterOrders(orders),
    isLoading: orders === null,
    error,
  }),
);

export const selectCurrentOrder = createSelector(
  ({ orders }: IState) => orders,
  ({ currentOrder }) => currentOrder,
);

export const selectIsOrderRefreshing = createSelector(
  ({ orders }: IState) => orders,
  ({ isRefreshing }) => isRefreshing,
);

export const selectShowOrdersIndicator = createSelector(
  ({ orders }: IState) => orders,
  ({ showIndicator }) => showIndicator,
);

export const selectIsOrderIndicatorShowed = createSelector(
  ({ orders }: IState) => orders,
  ({ isIndicatorHidden }) => !isIndicatorHidden,
);

export const selectusMakeOrderLoading = createSelector(
  ({ orders }: IState) => orders,
  ({ isMakeOrderLoading }) => isMakeOrderLoading,
);

export const selectLastOrder = createSelector(
  ({ orders }: IState) => orders,
  ({ lastOrder }) => lastOrder,
);

export const selectIsOnlyOneActiveOrder = createSelector(
  ({ orders }: IState) => orders,
  ({ isOnlyOneActiveOrder }) => isOnlyOneActiveOrder,
);
