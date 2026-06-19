import { takeEvery, put, all, call } from 'redux-saga/effects';
import { userService } from 'services/UserService';
import {
  getNutritionsSettingsSuccess,
  getNutritionsSettingsFailure,
  INutrition,
  ICalories,
  updateNutritionRequest,
  updateNutritionSuccess,
  updateNutritionFailure,
  updateCaloriesRequest,
  updateCaloriesSuccess,
  updateCaloriesFailure,
  resetNutritionRequest,
  resetNutritionSuccess,
  resetNutritionFailure,
  resetCaloriesSuccess,
  resetCaloriesFailure,
  resetNutritionsSettingsSuccess,
  resetNutritionsSettingsFailure,
} from 'core/reducers';
import { ACTIONS } from 'core/constants';
import { ActionType } from 'typesafe-actions';

export function* getNutritionsSettingsSaga() {
  try {
    const [{ data: nutritions }, { data: calories }]: [{ data: INutrition[] }, { data: ICalories }] = yield all([
      call(() => userService.getUserCustomFields('NUTRITION')),
      call(() => userService.getCalories()),
    ]);
    yield put(getNutritionsSettingsSuccess({ nutritions, calories }));
  } catch (e) {
    yield put(getNutritionsSettingsFailure(e));
  }
}

export function* updateNutritionSaga({ payload }: ActionType<typeof updateNutritionRequest>) {
  try {
    yield call(() => userService.updateUserCustomFields(payload));
    yield put(updateNutritionSuccess(payload));
  } catch (e) {
    yield put(updateNutritionFailure(e));
  }
}

export function* resetNutritionSaga({ payload }: ActionType<typeof resetNutritionRequest>) {
  try {
    yield call(() => userService.deleteUserCustomField(payload));
    yield put(resetNutritionSuccess(payload));
  } catch (e) {
    yield put(resetNutritionFailure(e));
  }
}

export function* updateCaloriesSaga({ payload }: ActionType<typeof updateCaloriesRequest>) {
  try {
    yield call(() => userService.updateCalories(payload));
    yield put(updateCaloriesSuccess(payload));
  } catch (e) {
    yield put(updateCaloriesFailure(e));
  }
}

export function* resetCaloriesSaga() {
  try {
    yield call(() => userService.deleteCalories());
    yield put(resetCaloriesSuccess());
  } catch (e) {
    yield put(resetCaloriesFailure(e));
  }
}

export function* resetNutritionsSettingsSaga() {
  try {
    yield all([call(() => userService.deleteUserCustomFields('NUTRITION')), call(() => userService.deleteCalories())]);
    yield put(resetNutritionsSettingsSuccess());
  } catch (e) {
    yield put(resetNutritionsSettingsFailure(e));
  }
}

export function* nutritionsSettingsSaga() {
  yield takeEvery(ACTIONS.GET_NUTRITIONS_SETTINGS_REQUEST, getNutritionsSettingsSaga);
  yield takeEvery(ACTIONS.UPDATE_NUTRITION_REQUEST, updateNutritionSaga);
  yield takeEvery(ACTIONS.UPDATE_CALORIES_REQUEST, updateCaloriesSaga);
  yield takeEvery(ACTIONS.RESET_NUTRITION_REQUEST, resetNutritionSaga);
  yield takeEvery(ACTIONS.RESET_CALORIES_REQUEST, resetCaloriesSaga);
  yield takeEvery(ACTIONS.RESET_NUTRITIONS_SETTINGS_REQUEST, resetNutritionsSettingsSaga);
}
