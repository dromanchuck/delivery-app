import { createAction, createReducer, ActionType } from 'typesafe-actions';

import { ACTIONS } from '../constants';
import { IStateRequestStatus } from '../types';

export const sendResetEmail = createAction(ACTIONS.SEND_RESET_EMAIL, (payload: string) => payload)();
export const sendResetEmailSuccess = createAction(ACTIONS.SEND_RESET_EMAIL_SUCCESS, (payload: void) => payload)();
export const sendResetEmailFailure = createAction(ACTIONS.SEND_RESET_EMAIL_FAILURE, (payload: Error) => payload)();

export const clearsendResetEmailStatus = createAction(ACTIONS.CLEAR_SEND_RESET_EMAIL_STATUS)();

export interface ISendResetEmailState extends IStateRequestStatus {}

const defaultState: ISendResetEmailState = {
  loading: false,
  success: null,
  error: null,
};

const actions = {
  sendResetEmail,
  sendResetEmailSuccess,
  sendResetEmailFailure,
  clearsendResetEmailStatus,
};

type Actions = ActionType<typeof actions>;

export const sendResetEmailReducer = createReducer<any, Actions>(defaultState)
  .handleAction(sendResetEmail, (state) => {
    return {
      ...state,
      loading: true,
    };
  })
  .handleAction(sendResetEmailSuccess, (state) => {
    return {
      ...state,
      success: true,
      loading: false,
    };
  })
  .handleAction(sendResetEmailFailure, (_state, { payload }) => ({
    success: false,
    loading: false,
    error: payload,
  }))
  .handleAction(clearsendResetEmailStatus, () => ({
    ...defaultState,
  }));
