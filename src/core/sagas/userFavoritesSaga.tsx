import { takeEvery, call, put, select } from 'redux-saga/effects';
import { Action } from 'redux-actions';

import { ACTIONS } from 'core/constants';
import { userService } from 'services/UserService';

import {
  getMoreFavoritesProvidersError,
  showFavoritesRefreshing,
  getUserFavoritesSuccess,
  getMoreFavoritesProvidersSuccess,
  getUserFavoritesError,
} from 'core/reducers';

import { reportService } from 'services/ReportService';
import { prepareProviders } from 'core/helpers';
import { getMyCoordinates, getMyCoordinatesCheck } from 'services/GeoLocationService';

interface IGetFavoritesPayload {
  page: number;
  pageInState: number;
  providerId: number;
}

export function* getUserFavoritesSaga({ payload: withRefreshing = false }: Action<boolean>) {
  try {
    if (withRefreshing) {
      yield put(showFavoritesRefreshing(true));
    }

    const gps = yield select(({ map: { gpsAfterInfoScreen } }) => gpsAfterInfoScreen);

    if (gps) {
      try {
        yield call(getMyCoordinatesCheck);

        const userPosition = gps ? yield call(getMyCoordinates) : null;

        const { data: providers } = yield call(() =>
          userService.getMoreFavoritesProviders({
            page: 0,
            latitude: userPosition?.latitude,
            longitude: userPosition?.longitude,
          }),
        );

        yield put(getUserFavoritesSuccess({ providers }));
      } catch {
        const { data: providers } = yield call(() =>
          userService.getMoreFavoritesProviders({
            page: 0,
          }),
        );

        yield put(getUserFavoritesSuccess({ providers }));
      }
      return;
    }
    const { data: providers } = yield call(() =>
      userService.getMoreFavoritesProviders({
        page: 0,
      }),
    );

    yield put(getUserFavoritesSuccess({ providers }));
  } catch (error) {
    reportService.reportError(error);
    yield put(getUserFavoritesError(error));
  }
}

function* getMoreFavoritesProvidersSaga({ payload: { page, pageInState } }: Action<IGetFavoritesPayload>) {
  try {
    if (pageInState >= page && page) {
      return;
    }

    const userPosition = yield call(getMyCoordinates);

    const { data: providers } = yield call(() =>
      userService.getMoreFavoritesProviders({
        page,
        latitude: userPosition?.latitude,
        longitude: userPosition?.longitude,
      }),
    );

    yield put(getMoreFavoritesProvidersSuccess({ providers: prepareProviders(providers) }));
  } catch (error) {
    reportService.reportError(error);
    yield put(getMoreFavoritesProvidersError(error));
  }
}

export function* userFavoritesSaga() {
  yield takeEvery(ACTIONS.GET_USER_FAVORITES, getUserFavoritesSaga);
  yield takeEvery(ACTIONS.GET_MORE_FAVORITES_PROVIDERS, getMoreFavoritesProvidersSaga);
}
