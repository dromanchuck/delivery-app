import { takeEvery, call, put } from 'redux-saga/effects';
import { Action } from 'redux-actions';

import { ACTIONS } from 'core/constants';
import { messagesService } from 'services/MessagesService';
import { getUserMessagesSuccess, IMessageResponse, getUserMessagesError, deleteMessageError } from 'core/reducers';
import { getTimeFromNow } from 'helpers';

import { reportService } from 'services/ReportService';
import i18next from 'i18next';

export function* getUserMessagesSaga() {
  try {
    const { data } = yield call(() => messagesService.getMessages());
    const currentLocale: string = i18next.language || 'en';

    const messages = data.map((message: IMessageResponse) => ({
      ...message,
      date: getTimeFromNow(message.createdOn, currentLocale),
    }));

    yield put(getUserMessagesSuccess(messages));
  } catch (error) {
    reportService.reportError(error);
    yield put(getUserMessagesError(error));
  }
}

function* deleteMessageSaga({ payload: id }: Action<number>) {
  try {
    yield call(() => messagesService.deleteMessage(id));
    yield call(getUserMessagesSaga);
  } catch (error) {
    reportService.reportError(error);
    yield put(deleteMessageError(error));
  }
}

function* viewMessageSaga({ payload: id }: Action<number>) {
  try {
    yield call(() => messagesService.viewMessage(id));
    yield call(getUserMessagesSaga);
  } catch (error) {
    reportService.reportError(error);
  }
}

export function* messagesSaga() {
  yield takeEvery(ACTIONS.GET_USER_MESSAGES, getUserMessagesSaga);
  yield takeEvery(ACTIONS.DELETE_MESSAGE, deleteMessageSaga);
  yield takeEvery(ACTIONS.VIEW_MESSAGE, viewMessageSaga);
}
