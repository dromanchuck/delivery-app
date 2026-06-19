import {
  sendResetEmail,
  sendResetEmailSuccess,
  sendResetEmailFailure,
  setNewPassword,
  setNewPasswordSuccess,
  setNewPasswordFailure,
} from 'core/reducers';
import { takeEvery, call, put } from 'redux-saga/effects';
import { forgotPassService } from 'services/ForgotPassService';

import { ActionType } from 'typesafe-actions';
import { ACTIONS } from '../constants';
import { navigate } from 'services/NavigationService';
import { reportService } from 'services/ReportService';

function* sendEmailSaga({ payload: email }: ActionType<typeof sendResetEmail>) {
  try {
    yield call(() => forgotPassService.sendEmail(email));

    yield put(sendResetEmailSuccess());
  } catch (e) {
    reportService.reportError(e);
    yield put(sendResetEmailFailure(e));
  }
}

function* setNewPasswordSaga({ payload }: ActionType<typeof setNewPassword>) {
  try {
    yield call(() => forgotPassService.resetPassword(payload));
    yield put(setNewPasswordSuccess());
    navigate('Welcome');
  } catch (e) {
    reportService.reportError(e);
    yield put(setNewPasswordFailure(e));
  }
}

export function* forgotPasswordSaga() {
  yield takeEvery(ACTIONS.SEND_RESET_EMAIL, sendEmailSaga);
  yield takeEvery(ACTIONS.SET_NEW_PASSWORD, setNewPasswordSaga);
}
