import { createAction, handleActions, Action } from 'redux-actions';

import { ACTIONS } from '../constants';
import { PreparationStatuses, IPaymentMethod } from 'core/types';
import { IWorkingHours } from './ProvidersReducer';
import { IAddress } from 'core';

export const getOrdersAction = createAction(ACTIONS.GET_ORDERS);
export const getOrdersSuccess = createAction(ACTIONS.GET_ORDERS_SUCCESS);
export const getOrdersError = createAction(ACTIONS.GET_ORDERS_ERROR);
export const getOrderStatus = createAction(ACTIONS.GET_CURRENT_ORDER_STATUS);
export const getOrderStatusSuccess = createAction(ACTIONS.GET_CURRENT_ORDER_STATUS_SUCCESS);
export const getOrderStatusError = createAction(ACTIONS.GET_CURRENT_ORDER_STATUS_ERROR);
export const cancelOrder = createAction(ACTIONS.CANCEL_ORDER);
export const cancelOrderSuccess = createAction(ACTIONS.CANCEL_ORDER_SUCCESS);
export const cancelOrderError = createAction(ACTIONS.CANCEL_ORDER_ERROR);
export const getCurrentOrder = createAction(ACTIONS.GET_CURRENT_ORDER);
export const getCurrentOrderSuccess = createAction(ACTIONS.GET_CURRENT_ORDER_SUCCESS);
export const getCurrentOrderError = createAction(ACTIONS.GET_CURRENT_ORDER_ERROR);
export const resetCurrentOrder = createAction(ACTIONS.RESET_CURRENT_ORDER);
export const changePickUpTime = createAction(ACTIONS.CHANGE_PICK_UP_TIME);
export const changePickUpTimeError = createAction(ACTIONS.CHANGE_PICK_UP_TIME_ERROR);
export const applyOrderRateAction = createAction(ACTIONS.APPLY_RATE);
export const showRefreshingOrderHistory = createAction(ACTIONS.SHOW_REFRESHING_ORDER_HISTORY);
export const ratedOrderSuccessAction = createAction(ACTIONS.RATED_ORDER_SUCCESS);
export const ratedOrderErrorAction = createAction(ACTIONS.RATED_ORDER_ERROR);
export const showOrderIsRefreshing = createAction(ACTIONS.SHOW_CURRENT_ORDER_REFRESHING);
export const markAsPickedUpAction = createAction(ACTIONS.MARK_AS_PICKED_UP);
export const abandonOrder = createAction(ACTIONS.ABANDON_ORDER);
export const abandonOrderError = createAction(ACTIONS.ABANDON_ORDER_ERROR);
export const makeReorder = createAction(ACTIONS.MAKE_REORDER);
export const makeReorderSuccess = createAction(ACTIONS.MAKE_REORDER_SUCCESS);
export const makeReorderError = createAction(ACTIONS.MAKE_REORDER_ERROR);
export const deleteOrderHistory = createAction(ACTIONS.DELETE_ORDER_HISTORY);
export const deleteOrder = createAction(ACTIONS.DELETE_ORDER);
export const getOrderItems = createAction(ACTIONS.GET_ORDER_ITEMS_FOR_RATINGS);
export const setOrderItems = createAction(ACTIONS.SET_ORDER_ITEMS_FOR_RATINGS);

export interface IOrderItem {
  id: number;
  price: number;
  quantity: number;
  status: string;
  product_id: number;
  product_name: string;
  product_icon_url: string;
  product_logo_url: string;
}

export interface IOrder {
  id: number;
  type: string;
  can_be_rated: boolean;
  shopping_cart_id: number;
  provider_id: number;
  provider_logo_url: string;
  provider_icon_url: string;
  provider_name: string;
  total_amount: number;
  vat_amount: number;
  pickup_number: string;
  created_on: string;
  order_items: IOrderItem[];
  rated: boolean;
  can_be_rate: boolean;
  pickup_time: string;
  currency_code: string;
  status: PreparationStatuses;
  provider_on_map_url?: string;
  location_name?: string;
  provider_time_zone: string;
  working_hours: IWorkingHours[];
  preparation_time: string;
  country: string;
  address: string;
  zip: string;
  email: string;
  stripe_payment: { payment_method: IPaymentMethod };
  paypal_payment: { order_id: string };
  phone: string;
  discount_amount: number;
  comment: string;
  gross_amount: number;
  is_need_cutlery: boolean;
  tips_amount: number;
  tips_percent: number;
  deliveryAddress: IAddress;
}

interface IOrderItemsForRating {
  products: IOrder[];
  provider: {
    providerName: string;
    providerLogo: string;
  };
}

export interface IOrders {
  orders: IOrder[] | null;
  currentOrder: IOrder | null;
  showIndicator: boolean;
  totalPages: number;
  totalElements: number;
  page: number;
  isRefreshing: boolean;
  ratedOrderSuccess: boolean;
  lastOrder: IOrder | null;
  isIndicatorHidden: boolean;
  error: Error | null;
  orderItemsForRating: IOrderItemsForRating | null;
  isMakeOrderLoading: boolean;
  isOnlyOneActiveOrder: boolean;
}

const defaultState: IOrders = {
  orders: null,
  currentOrder: null,
  showIndicator: false,
  totalPages: 0,
  totalElements: 0,
  page: 0,
  isRefreshing: false,
  ratedOrderSuccess: false,
  lastOrder: null,
  isIndicatorHidden: false,
  error: null,
  orderItemsForRating: null,
  isMakeOrderLoading: false,
  isOnlyOneActiveOrder: true,
};

export const ordersReducer = handleActions<IOrders, any>(
  {
    [ACTIONS.GET_ORDERS_SUCCESS]: (
      state: IOrders,
      {
        payload: {
          content,
          totalElements,
          totalPages,
          pageable: { pageNumber: page },
        },
      }: Action<{ content: IOrder[] }>,
    ): IOrders => ({
      ...state,
      orders: page ? [...state.orders, ...content] : content,
      totalElements,
      page,
      totalPages,
      isRefreshing: false,
    }),
    [ACTIONS.GET_CURRENT_ORDER_STATUS_SUCCESS]: (
      state: IOrders,
      {
        payload: { showIndicator, lastOrder, isOnlyOneActiveOrder },
      }: Action<{ showIndicator: boolean; lastOrder?: IOrder; isOnlyOneActiveOrder: boolean }>,
    ) => {
      return lastOrder
        ? {
            ...state,
            showIndicator,
            lastOrder,
            isOnlyOneActiveOrder,
          }
        : { ...state, showIndicator, lastOrder: null, isOnlyOneActiveOrder };
    },
    [ACTIONS.GET_CURRENT_ORDER_SUCCESS]: (state: IOrders, { payload }) => {
      const { orders } = state;
      const address = payload?.delivery_address;
      const currentOrder = address
        ? {
            ...payload,
            delivery_address: undefined,
            deliveryAddress: {
              address1: address.address,
              address2: address?.address_2,
              firstName: address.first_name,
              secondName: address.last_name,
              zipCode: address.zip_code,
              city: address.city,
              company: address.company_name,
              floor: address.floor,
            },
          }
        : payload;

      if (orders) {
        const newOrders: IOrder[] = orders?.map(order =>
          order.id === currentOrder.id ? { ...order, ...currentOrder } : { ...order },
        );

        return {
          ...state,
          currentOrder,
          isRefreshing: false,
          orders: newOrders,
        };
      }

      return {
        ...state,
        currentOrder,
        isRefreshing: false,
      };
    },
    [ACTIONS.SHOW_CURRENT_ORDER_REFRESHING]: (state: IOrders, { payload: isRefreshing }: Action<boolean>) => {
      return {
        ...state,
        isRefreshing,
      };
    },
    [ACTIONS.RESET_CURRENT_ORDER]: (state: IOrders) => ({ ...state, currentOrder: null, isRefreshing: false }),
    [ACTIONS.SHOW_REFRESHING_ORDER_HISTORY]: (state: IOrders, { payload: isRefreshing }: Action<boolean>) => {
      return {
        ...state,
        isRefreshing,
      };
    },
    [ACTIONS.RATED_ORDER_SUCCESS]: (
      state: IOrders,
      { payload: { ratedOrderSuccess } }: Action<{ ratedOrderSuccess: boolean }>,
    ) => {
      return { ...state, ratedOrderSuccess };
    },
    [ACTIONS.RATED_ORDER_ERROR]: (state: IOrders, { payload: error }: Action<Error>) => ({ ...state, error }),
    [ACTIONS.SHOW_ORDER_INDICATOR]: (state: IOrders, { payload: showIndicator }) => ({
      ...state,
      isIndicatorHidden: !showIndicator,
    }),
    [ACTIONS.CHANGE_PICK_UP_TIME_ERROR]: (state: IOrders, { payload: error }: Action<Error>) => ({
      ...state,
      error,
    }),
    [ACTIONS.RESET_ERROR]: (state: IOrders) => ({ ...state, error: null }),
    [ACTIONS.ABANDON_ORDER_ERROR]: (state: IOrders, { payload: error }: Action<Error>) => ({
      ...state,
      error,
    }),
    [ACTIONS.MAKE_REORDER]: (state: IOrders) => ({ ...state, isMakeOrderLoading: true }),
    [ACTIONS.MAKE_REORDER_SUCCESS]: (state: IOrders) => ({ ...state, isMakeOrderLoading: false }),
    [ACTIONS.MAKE_REORDER_ERROR]: (state: IOrders, { payload: error }) => ({
      ...state,
      isMakeOrderLoading: false,
      error,
    }),
    [ACTIONS.SET_ORDER_ITEMS_FOR_RATINGS]: (state: IOrders, { payload: orderItemsForRating }) => ({
      ...state,
      orderItemsForRating,
    }),
  },
  defaultState,
);
