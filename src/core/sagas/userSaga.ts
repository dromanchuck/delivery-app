import { takeEvery, call, put, select } from 'redux-saga/effects';
import { Image } from 'react-native-image-crop-picker';
import { Action } from 'redux-actions';

import { ACTIONS } from 'core/constants';
import { userService } from 'services/UserService';
import { authService } from 'services/AuthService';
import {
  getUserPreferencesSuccess,
  UpdateUserHabitPayload,
  IUserResponse,
  setAvatarUrl,
  setAvatarUrlError,
  getUserPreferencesError,
  applyHabitsError,
  applyHabitsAction,
} from 'core/reducers';
import { getProfile } from 'selectors';
import { applySettingsActionError } from 'core/reducers/LanguagesReducer';

import { reportService } from 'services/ReportService';
import { setStatistics } from 'core/reducers/UserReducer';
import { AxiosResponse } from 'axios';

function* getUserHabitsSaga() {
  try {
    const { data } = yield call(() => userService.getUserPreferences());

    yield put(getUserPreferencesSuccess(data));
  } catch (error) {
    reportService.reportError(error);
    yield put(getUserPreferencesError(error));
  }
}

function* updateUserHabitsSaga({ payload }: UpdateUserHabitPayload) {
  const { custom_field_id, value } = payload;
  try {
    if (value) {
      yield call(() => userService.updateCustomField(payload));
    } else {
      yield call(() => userService.resetCustomField(custom_field_id));
    }
  } catch (error) {
    yield put(
      applyHabitsAction({
        custom_field_id,
        value: !value,
      }),
    );
    reportService.reportError(error);
    yield put(applyHabitsError(error));
  }
}

function* changeAvatarSaga({ payload: image }: Action<Image>) {
  yield put(setAvatarUrl(image.path));

  const { firstName, lastName, email, language, stripeId, phone_number } = yield select(getProfile);

  try {
    const data = yield call(() => userService.uploadAvatar(image, email));
    const parsedData = data ? JSON.parse(data.data) : null;
    const image_id = parsedData ? parsedData.id : '';

    if (image_id) {
      const edited: IUserResponse = {
        email,
        first_name: firstName,
        image_id,
        language,
        last_name: lastName,
        stripe_customer_id: stripeId,
        phone_number: Boolean(phone_number?.length) ? phone_number : null,
      };

      yield call(() => authService.editProfile(edited));
    }
  } catch (error) {
    reportService.reportError(error);
    yield put(setAvatarUrlError(error));
  }
}

function* updateSettingsSaga({ payload: language }: Action<string>) {
  try {
    const userInfo = yield select(getProfile);
    const { firstName, lastName, imageID, phone_number } = userInfo;

    const preparedData: IUserResponse = {
      ...userInfo,
      first_name: firstName,
      image_id: imageID,
      last_name: lastName,
      language,
      phone_number: Boolean(phone_number?.length) ? phone_number : null,
    };

    yield call(() => authService.editProfile(preparedData));
  } catch (error) {
    reportService.reportError(error);
    yield put(applySettingsActionError(error));
  }
}

export function* getStatisticsSaga() {
  try {
    const res: AxiosResponse = yield call(() => userService.getStatistics());

    if (res) {
      const { data } = res;
      yield put(setStatistics(data));
    }
  } catch (error) {
    reportService.reportError(error);
  }
}

export function* userSaga() {
  yield takeEvery(ACTIONS.GET_USER_PREFERENCES, getUserHabitsSaga);
  yield takeEvery(ACTIONS.UPDATE_HABITS, updateUserHabitsSaga);
  yield takeEvery(ACTIONS.CHANGE_AVATAR, changeAvatarSaga);
  yield takeEvery(ACTIONS.APPLY_SETTINGS, updateSettingsSaga);
  yield takeEvery(ACTIONS.GET_STATISTICS, getStatisticsSaga);
}
