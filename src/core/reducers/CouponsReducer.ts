import { handleActions, createAction } from 'redux-actions';

import { ACTIONS } from '../constants';

export interface ICoupon {
  amount: number;
  name: string;
  available_from: string;
  available_to: string;
  id: number;
  restrictions: {
    [key: string]: string[];
  };
  type: CouponType;
  currency_code?: string;
  discount?: number;
  min_order_amount?: number;
  max_coupon_amount?: number;
  is_first_order_only?: boolean;
}

export enum CouponType {
  SINGLE_AMOUNT = 'SINGLE_AMOUNT',
  PARTIAL_AMOUNT = 'PARTIAL_AMOUNT',
  PERCENT = 'PERCENT',
}

export interface ICoupons {
  coupons: ICoupon[];
  isLoading: boolean;
  error: Error | null;
}

const defaultState: ICoupons = {
  isLoading: false,
  coupons: [],
  error: null,
};

export const getCouponsRequest = createAction(ACTIONS.GET_COUPONS_REQUEST);
export const getCouponsSuccess = createAction(ACTIONS.GET_COUPONS_SUCCESS);
export const getCouponsError = createAction(ACTIONS.GET_COUPONS_ERROR);
export const addCouponRequest = createAction(ACTIONS.ADD_COUPON_REQUEST);
export const addCouponSuccess = createAction(ACTIONS.ADD_COUPON_SUCCESS);
export const addCouponError = createAction(ACTIONS.ADD_COUPON_ERROR);

export const couponReducer = handleActions<ICoupons, any>(
  {
    [ACTIONS.GET_COUPONS_SUCCESS]: (state: ICoupons, { payload: coupons }) => ({
      ...state,
      isLoading: false,
      coupons,
      error: null,
    }),
    [ACTIONS.GET_COUPONS_REQUEST]: (state: ICoupons) => ({ ...state, isLoading: true, error: null }),
    [ACTIONS.GET_COUPONS_ERROR]: (state: ICoupons, { payload: error }) => ({ ...state, isLoading: false, error }),
    [ACTIONS.ADD_COUPON_ERROR]: (state: ICoupons, { payload: error }) => ({ ...state, isLoading: false, error }),
    [ACTIONS.RESET_ERROR]: (state: ICoupons) => ({ ...state, error: null }),
  },
  defaultState,
);
