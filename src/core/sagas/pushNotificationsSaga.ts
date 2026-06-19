import { takeEvery, call, put, take, spawn, select } from 'redux-saga/effects';
import { Action } from 'redux-actions';

import { ACTIONS } from '../constants';
import { firebaseService } from 'services/FirebaseService';
import { stopPush } from '../reducers/AuthReducer';
import { navigate } from 'services/NavigationService';
import { INotificationResponse, Notifications } from 'core/types';
import {
  getUserMessagesAction,
  getOrdersAction,
  getCurrentOrder,
  getOrderStatus,
  getComplaint,
  getUserRatings,
} from 'core/reducers';
import { selectCurrentOrder } from 'core/selectors';
import { reportService } from 'services/ReportService';
import { SCREENS } from 'navigation/constants';
import { flashMessageService } from 'services/FlashMessageService';

function* listenToPush() {
  const firebaseChannel = yield call(firebaseService.getListener);
  // TODO any will be changed when we know push types from backend
  yield takeEvery(firebaseChannel, function* (notification: INotificationResponse<any>) {
    //TODO here we should dispatch actions to handle notifications

    if (notification) {
      const {
        data: { type },
        notification: { title, body },
      } = notification;

      flashMessageService.showSuccessMessage({ text: body, title: type?.includes('VESSEL') ? title : null });

      if (type === 'ORDER_DECLINED' || type === 'ORDER_PICKED_UP' || type === 'ORDER_ABANDONED') {
        navigate('OrderModalScreen', { type });
      }

      if (type?.includes('ORDER')) {
        if (type === 'ORDER_INVOICE_SENT') {
          const orderId = notification?.data?.orderId;

          yield put(getComplaint(orderId));
        }

        if (type === 'ORDER_PICKED_UP') {
          yield put(getUserRatings());
        }

        yield put(getOrdersAction({ page: 0 }));
        const order = yield select(selectCurrentOrder);
        yield put(getOrderStatus());

        if (Number(order?.id) === Number(notification?.data?.orderId)) {
          yield put(getCurrentOrder({ orderId: order?.id, provider_id: order?.provider_id }));
        }
      }
    }
  });

  yield take(ACTIONS.STOP_PUSH);

  firebaseChannel.close();
}

export function* startListeningToPush() {
  yield put(stopPush());

  try {
    const canRun = yield call(firebaseService.canRun.bind(firebaseService));

    if (canRun) {
      yield spawn(listenToPush);
      yield spawn(updateFirebaseTokenSaga);
    }
  } catch (err) {
    if (err.name === 'PushNotAllowed' || err.name === 'PushNotEnabled') {
      navigate(SCREENS.Settings);

      return;
    }
  }
}

function* updateFirebaseTokenSaga() {
  const firebaseTokenChannel = yield call(firebaseService.onTokenRefreshListener);

  yield takeEvery(firebaseTokenChannel, function* (token: string) {
    try {
      yield call(firebaseService.registerToken.bind(firebaseService, token));
    } catch (err) {
      reportService.reportError(err);
    }
  });
}

export function* stopPushAppSaga() {
  yield put(stopPush());
  try {
    yield call(firebaseService.stopPushApp.bind(firebaseService));
  } catch (err) {
    reportService.reportError(err);
  }
}

function* tapMessageSaga({ payload: notification }: Action<any>) {
  try {
    if (notification && notification.type === 'PUSH') {
      const {
        data: { type, orderId },
      } = notification;

      if (type === Notifications.MESSAGE) {
        navigate('Messages');

        yield put(getUserMessagesAction());
      }

      if (type?.includes('COUPON')) {
        navigate('PaymentsScreen', { selectedIndex: 1 });
        return;
      }

      if (type === 'ORDER_RATING_REMIND') {
        navigate('RateOrder', {
          orderID: orderId,
          orderProducts: [],
        });
        return;
      }

      if (type?.includes('ORDER')) {
        navigate('OrderStatus', { id: orderId });

        if (type === 'ORDER_INVOICE_SENT') {
          const orderId = notification?.data?.orderId;

          yield put(getComplaint(orderId));
        }

        yield put(getOrdersAction({ page: 0 }));
        const order = yield select(selectCurrentOrder);
        yield put(getOrderStatus());

        if (Number(order?.id) === Number(notification?.data?.orderId)) {
          yield put(getCurrentOrder({ orderId: order?.id, provider_id: order?.provider_id }));
        }
      }

      if (type?.includes('VESSEL')) {
        navigate('Vessels');
        return;
      }
    }
  } catch (err) {
    reportService.reportError(err);
  }
}

export function* pushNotificationsSaga() {
  yield takeEvery(ACTIONS.START_PUSH, startListeningToPush);
  yield takeEvery(ACTIONS.STOP_APP_PUSH, stopPushAppSaga);
  yield takeEvery(ACTIONS.TAP_MESSAGE, tapMessageSaga);
}
