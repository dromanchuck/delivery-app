import { takeEvery, put, call } from 'redux-saga/effects';
import { Action } from 'redux-actions';

import { ACTIONS } from '../constants';
import { sendComplaintRequest, getComplaintSuccess, getComplaintError, resetComplaint } from 'core/reducers';
import { complaintService } from 'services/ComplaintService';
import { reportService } from 'services/ReportService';
import { navigationRef } from 'services/NavigationService';

function* sendComplaintSaga({
  payload: { orderId, complaintText },
}: Action<{ orderId: number; complaintText: string }>) {
  try {
    yield put(sendComplaintRequest());

    const res = yield call(() => complaintService.sendComplaint(orderId, complaintText));

    if (res && res.data) {
      const {
        complaint_status: complaintStatus,
        complaint_text: complaintText,
        id,
        orders_id: orderId,
        answer,
      } = res.data;

      yield put(getComplaintSuccess({ complaintStatus, complaintText, id, orderId, answer }));
    }
  } catch (e) {
    yield put(getComplaintError(e));
    reportService.reportError(e);
  }
}

function* deleteComplaintSaga({ payload: complaintId }: Action<number>) {
  try {
    yield call(() => complaintService.deleteComplaint(complaintId));

    yield navigationRef?.current?.goBack();

    yield put(resetComplaint());
  } catch (e) {
    reportService.reportError(e);
  }
}

function* getComplaintSaga({ payload: orderId }: Action<number>) {
  try {
    yield put(sendComplaintRequest());
    yield getCurrentComplaintSaga(orderId);
  } catch (error) {
    reportService.reportError(error);
  }
}

function* refreshComplaintSaga({ payload: orderId }: Action<number>) {
  yield getCurrentComplaintSaga(orderId);
}

function* getCurrentComplaintSaga(orderId: number) {
  try {
    const complaint = yield call(() => complaintService.getComplaintByOrderId(orderId));

    if (complaint?.data?.content?.length) {
      const [complaintObj] = complaint?.data?.content;

      const {
        complaint_status: complaintStatus,
        complaint_text: complaintText,
        id,
        orders_id: orderId,
        answer,
      } = complaintObj;

      yield put(getComplaintSuccess({ complaintStatus, complaintText, orderId, id, answer }));
    }

    yield put(getComplaintSuccess());
  } catch (error) {
    reportService.reportError(error);
  }
}

export function* complaintSaga() {
  yield takeEvery(ACTIONS.SEND_COMPLAINT, sendComplaintSaga);
  yield takeEvery(ACTIONS.DELETE_COMPLAINT, deleteComplaintSaga);
  yield takeEvery(ACTIONS.GET_COMPLAINT, getComplaintSaga);
  yield takeEvery(ACTIONS.REFRESH_COMPLAINT, refreshComplaintSaga);
}
