import { createReducer, createAction, ActionType } from 'typesafe-actions';

import { ACTIONS } from '../constants';

export interface ISettingsItem {
  description: string;
  name: string;
  unit: string;
  value: string;
}

export interface ISettingsState {
  appSettings: ISettingsItem[] | null;
}

const defaultState: ISettingsState = {
  appSettings: null,
};

export const getAppSettingsRequest = createAction(ACTIONS.GET_APP_SETTINGS_REQUEST)();
export const getAppSettingsSuccess = createAction(ACTIONS.GET_APP_SETTINGS_SUCCESS)<ISettingsItem[]>();
export const getAppSettingsFailure = createAction(ACTIONS.GET_APP_SETTINGS_FAILURE)<Error>();

const actions = {
  getAppSettingsSuccess,
};

export const settingsReducer = createReducer<ISettingsState, ActionType<typeof actions>>(defaultState).handleAction(
  getAppSettingsSuccess,
  (state, { payload }) => ({
    ...state,
    appSettings: payload,
  }),
);
