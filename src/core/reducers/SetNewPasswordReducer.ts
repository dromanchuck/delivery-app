import { createAction, createReducer, ActionType } from 'typesafe-actions';

import { ACTIONS } from '../constants';
import { IStateRequestStatus } from '../types';

export const setNewPassword = createAction(ACTIONS.SET_NEW_PASSWORD, (payload: ISetNewPassword) => payload)();
export const setNewPasswordSuccess = createAction(ACTIONS.SET_NEW_PASSWORD_SUCCESS, (payload: void) => payload)();
export const setNewPasswordFailure = createAction(ACTIONS.SET_NEW_PASSWORD_FAILURE, (payload: Error) => payload)();

export interface ISetNewPassword {
  password: string;
  reset_token: string;
}

export const clearSetNewPasswordStatus = createAction(ACTIONS.CLEAR_SET_NEW_PASSWORD_STATUS)();

export interface ISetNewPasswordState extends IStateRequestStatus {}

const defaultState: ISetNewPasswordState = {
  loading: false,
  success: null,
  error: null,
};

const actions = {
  setNewPassword,
  setNewPasswordSuccess,
  setNewPasswordFailure,
  clearSetNewPasswordStatus,
};

type Actions = ActionType<typeof actions>;

export const setNewPasswordReducer = createReducer<ISetNewPasswordState, Actions>(defaultState)
  .handleAction(setNewPassword, state => {
    return {
      ...state,
      loading: true,
    };
  })
  .handleAction(setNewPasswordSuccess, state => {
    return {
      ...state,
      success: true,
      loading: false,
    };
  })
  .handleAction(setNewPasswordFailure, (_state, { payload }) => ({
    success: false,
    loading: false,
    error: payload,
  }))
  .handleAction(clearSetNewPasswordStatus, () => ({
    ...defaultState,
  }));
