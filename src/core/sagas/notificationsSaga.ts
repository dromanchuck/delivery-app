import { takeEvery, call, put } from 'redux-saga/effects';
import { Action } from 'redux-actions';

import { ACTIONS } from '../constants';
import { reportService } from 'services/ReportService';
import { notificationsCenterService } from 'services/NotificationsCenterService';
import { INotifications, setNotificationsSettings } from 'core';

function* toggleNotificationItemSaga({ payload: { value } }: Action<{ value: boolean; key: string }>) {
  try {
    yield call(() => notificationsCenterService.changeNewsLetter(value));
  } catch (e) {
    reportService.reportError(e);
  }
}

function* getNotificationsSettings() {
  try {
    const result = yield call(() => notificationsCenterService.getNotificationsSettings());

    if (result) {
      const { data } = result;

      const formatedData = data.reduce((acc: INotifications, value: { settings_type: string; enable: true }) => {
        if (value.settings_type === 'CLIENT_SYSTEM_SETTINGS') {
          return { ...acc, systemEmails: value.enable };
        }

        if (value.settings_type === 'CLIENT_NEWSLETTER_OPT_IN') {
          return { ...acc, newsLetters: value.enable };
        }

        return acc;
      }, {});

      yield put(setNotificationsSettings(formatedData));
    }
  } catch (e) {
    reportService.reportError(e);
  }
}

export function* notificationsSaga() {
  yield takeEvery(ACTIONS.TOGGLE_NOTIFICATION_ITEM, toggleNotificationItemSaga);
  yield takeEvery(ACTIONS.GET_NOTIFICATIONS_SETTINGS, getNotificationsSettings);
}
