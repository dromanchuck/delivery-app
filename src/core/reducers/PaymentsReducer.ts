import { handleActions, createAction, Action } from 'redux-actions';

import { ACTIONS } from '../constants';

export interface ICard {
  brand: string;
  id: string;
  fingerprint: string;
  lastFour?: string;
}

export interface ICardForm {
  cardNumber: string;
  month: string;
  year: string;
  cvv: string;
  name: string;
}

export enum NativeMethods {
  'ApplePay' = 'Apple Pay',
  'GooglePay' = 'Google Pay',
}

export interface IPayments {
  cards: ICard[] | null;
  defaultPayment: string | null;
  loading: boolean;
  refreshing: boolean;
  success: boolean | null;
  error: Error | null;
  nativeMethod: NativeMethods | null;
}

const defaultState: IPayments = {
  cards: null,
  defaultPayment: null,
  loading: false,
  refreshing: false,
  success: null,
  error: null,
  nativeMethod: null,
};

export const getUserCards = createAction(ACTIONS.GET_USER_CARDS);
export const getUserCardsSuccess = createAction(ACTIONS.GET_USER_CARDS_SUCCESS);
export const getUserCardsError = createAction(ACTIONS.GET_USER_CARDS_ERROR);
export const getUserCardsRequest = createAction(ACTIONS.GET_USER_CARDS_REQUEST);
export const addCard = createAction(ACTIONS.ADD_CARD);
export const addCardError = createAction(ACTIONS.ADD_CARD_ERROR);
export const deleteCard = createAction<string>(ACTIONS.DELETE_CARD);
export const deleteCardSuccess = createAction(ACTIONS.DELETE_CARD_SUCCESS);
export const deleteCardError = createAction(ACTIONS.DELETE_CARD_ERROR);
export const setDefaultPaymentMethod = createAction<string>(ACTIONS.SET_DEFAULT_PAYMENT_METHOD);
export const setDefaultPaymentMethodError = createAction(ACTIONS.SET_DEFAULT_PAYMENT_METHOD_ERROR);
export const setDefaultPaymentMethodSuccess = createAction(ACTIONS.SET_DEFAULT_PAYMENT_METHOD_SUCCESS);
export const refreshCards = createAction(ACTIONS.REFRESH_CARDS);
export const resetCardsRequestStatus = createAction(ACTIONS.RESET_CARDS_REQUEST_STATUS);
export const attachCard = createAction(ACTIONS.ATTACH_CARD);

export const paymentsReducer = handleActions<IPayments, any>(
  {
    [ACTIONS.GET_USER_CARDS_SUCCESS]: (
      state: IPayments,
      {
        payload: { cards, defaultPayment, nativeMethod },
      }: Action<{ cards: ICard[]; defaultPayment: string; nativeMethod: NativeMethods }>,
    ) => ({
      ...state,
      cards,
      defaultPayment,
      loading: false,
      refreshing: false,
      success: null,
      nativeMethod,
    }),
    [ACTIONS.GET_USER_CARDS_ERROR]: (state: IPayments) => ({
      ...state,
      loading: false,
      success: false,
    }),
    [ACTIONS.GET_USER_CARDS_REQUEST]: (state: IPayments) => ({
      ...state,
      loading: true,
    }),
    [ACTIONS.SET_DEFAULT_PAYMENT_METHOD_SUCCESS]: (state: IPayments, { payload: defaultPayment }: Action<string>) => ({
      ...state,
      defaultPayment,
    }),
    [ACTIONS.GET_USER_CARDS]: (state: IPayments) => ({
      ...state,
      loading: true,
      success: null,
    }),
    [ACTIONS.ADD_CARD]: (state: IPayments, { payload }: Action<ICard>) => ({
      ...state,
      cards: state.cards ? [...state.cards, payload] : [payload],
      loading: false,
      success: true,
    }),
    [ACTIONS.DELETE_CARD]: (state: IPayments, { payload: paymentId }) => ({
      ...state,
      cards: state.cards?.filter(item => item.id !== paymentId) || [],
      loading: true,
    }),
    [ACTIONS.DELETE_CARD_SUCCESS]: (state: IPayments) => ({ ...state, loading: false }),
    [ACTIONS.DELETE_CARD_ERROR]: (state: IPayments) => ({ ...state, loading: false }),
    [ACTIONS.ADD_CARD_ERROR]: (state: IPayments, { payload: error }) => ({ ...state, loading: false, error }),
    [ACTIONS.REFRESH_CARDS]: (state: IPayments) => ({ ...state, refreshing: true }),
    [ACTIONS.RESET_CARDS_REQUEST_STATUS]: (state: IPayments) => ({
      ...state,
      loading: false,
      success: null,
      error: null,
    }),
  },
  defaultState,
);
