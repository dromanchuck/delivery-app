import { takeEvery, put, select, call } from 'redux-saga/effects';
import AsyncStorage from '@react-native-community/async-storage';

import { ACTIONS } from '../constants';

import {
  saveFiltersToRedux,
  ApplyFiltersType,
  getClosestProvidersListByCoordinates,
  RequestTypesProviders,
} from '../reducers';

import { applyFiltersError } from 'core/reducers/FilterReducer';
import { reportService } from 'services/ReportService';
import { getProvidersByPolygon } from 'core/reducers/ProvidersReducer';
import { selectRequestTypeProviders } from 'core/selectors/LocationSelectors';

function* getProvidersWithFilterSaga({ payload }: ApplyFiltersType) {
  try {
    const { userIncompatible } = payload;

    yield call(AsyncStorage.setItem, 'userIncompatible', String(userIncompatible));
    yield put(saveFiltersToRedux(payload));

    const requestType = yield select(selectRequestTypeProviders);

    if (requestType === RequestTypesProviders.POLYGON) {
      yield put(getProvidersByPolygon());
      return;
    }

    yield put(getClosestProvidersListByCoordinates());
  } catch (error) {
    reportService.reportError(error);
    yield put(applyFiltersError(error));
  }
}

export function* filtersSaga() {
  yield takeEvery(ACTIONS.APPLY_FILTERS, getProvidersWithFilterSaga);
}
