import { takeEvery, select, call, put } from 'redux-saga/effects';
import { Action } from 'redux-actions';

import { providersService } from 'services/ProvidersService';
import { getMyCoordinates } from 'services/GeoLocationService';
import { showRefreshing, ProviderLikeAction } from 'core';

import { reportService } from 'services/ReportService';
import { selectRequestTypeProviders } from 'core/selectors/LocationSelectors';

import { ACTIONS } from '../../constants';
import { selectUserLocation } from '../../selectors';

import {
  refreshClosestProvidersList,
  RequestTypesProviders,
  refreshProvidersByPolygon,
  initProviders,
} from 'core/reducers/MapReducer';

import { refreshClosestProvidersWithoutGPSSaga } from './closestProvidersSaga';

function* addProviderToFavoriteSaga({ payload: { id, favorite } }: ProviderLikeAction) {
  try {
    const action = favorite ? providersService.removeProviderFromFavorites : providersService.addProviderToFavorites;
    yield call(() => action.call(providersService, id));
  } catch (err) {
    reportService.reportError(err);
  }
}

function* refreshProvidersList({
  payload,
}: Action<{ categoryName: string; page: number; pageInState: number; showRefresh?: boolean }>) {
  try {
    const { showRefresh } = payload;

    if (showRefresh) {
      yield put(showRefreshing(true));
    }

    const requestType = yield select(selectRequestTypeProviders);

    if (requestType === RequestTypesProviders.CLOSEST) {
      try {
        yield call(getMyCoordinates);

        const userCoordinates = yield select(selectUserLocation);

        if (userCoordinates === null) {
          yield put(initProviders());
          yield put(showRefreshing(false));
          return;
        }
        yield put(refreshClosestProvidersList(payload));
      } catch (err) {
        yield call(() => refreshClosestProvidersWithoutGPSSaga(payload));
      }

      return;
    }

    if (requestType === RequestTypesProviders.POLYGON) {
      yield put(refreshProvidersByPolygon(payload));
      return;
    }
  } catch (err) {
    reportService.reportError(err);
  }
}

export function* providersSaga() {
  yield takeEvery(ACTIONS.REFRESH_PROVIDER_LIST, refreshProvidersList);
  yield takeEvery(ACTIONS.ADD_TO_PROVIDER_FAVORITES, addProviderToFavoriteSaga);
}
