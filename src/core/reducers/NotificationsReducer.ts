import { handleActions, createAction, Action } from 'redux-actions';

import { ACTIONS } from '../constants';

export interface INotifications {
  newsLetters?: boolean;
  systemEmails?: boolean;
}

const defaultState: INotifications = {};

export const toggleNotificationItem = createAction(ACTIONS.TOGGLE_NOTIFICATION_ITEM);
export const getNotificationsSettings = createAction(ACTIONS.GET_NOTIFICATIONS_SETTINGS);
export const setNotificationsSettings = createAction(ACTIONS.SET_NOTIFICATIONS_SETTINGS);

export const notificationsReducer = handleActions<INotifications, any>(
  {
    [ACTIONS.TOGGLE_NOTIFICATION_ITEM]: (
      state: INotifications,
      { payload: { key, value } }: Action<{ key: string; value: boolean }>,
    ) => ({
      ...state,
      [key]: value,
    }),
    [ACTIONS.SET_NOTIFICATIONS_SETTINGS]: (state: INotifications, { payload }) => ({ ...state, ...payload }),
  },
  defaultState,
);
