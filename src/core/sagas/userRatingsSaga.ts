import { takeEvery, call, put } from 'redux-saga/effects';
import { Action } from 'redux-actions';

import { ACTIONS } from 'core/constants';
import { userService } from 'services/UserService';
import {
  getUserRatingsSuccess,
  getUserRatingsProductsSuccess,
  getUserRatingsProvidersSuccess,
  showRatingsRefreshing,
  refreshRatingsProductsSuccess,
  refreshRatingsProvidersSuccess,
  getUserRatingsProvidersError,
  refreshRatingsProductsError,
  getUserRatingsProductsError,
  getUserRatingsError,
  refreshRatingsProvidersError,
} from 'core/reducers';

import { reportService } from 'services/ReportService';
import { prepareRatingsProviders } from 'core/helpers';
import { setIsInactiveShop } from 'core/reducers/UserRatingsReducer';

interface IGetRatingsPayload {
  page: number;
  pageInState: number;
  providerId: number;
}

interface IRefreshPayload {
  refreshing: boolean;
  page: number;
  providerId: number;
}

export function* getUserRatingsSaga() {
  try {
    const { data: providers } = yield call(() => userService.getUserRatingsProviders(0));
    const preparedProviders = prepareRatingsProviders(providers?.content);

    yield put(
      getUserRatingsSuccess({
        providers: { ...providers, content: [...preparedProviders] },
      }),
    );
  } catch (error) {
    reportService.reportError(error);
    yield put(getUserRatingsError(error));
  }
}

function* getUserRatingsProductsSaga({ payload: { page, pageInState, providerId } }: Action<IGetRatingsPayload>) {
  try {
    if (pageInState >= page && page) {
      return;
    }
    const { data: products } = yield call(() => userService.getUserRatingsProducts(page, providerId));

    yield put(getUserRatingsProductsSuccess({ products }));
  } catch (error) {
    if (error.response.data?.status === 400 && error.response.data.resource_key === 'SHOP_IS_INACTIVE') {
      yield put(setIsInactiveShop(true));
    }
    reportService.reportError(error);
    yield put(getUserRatingsProductsError(error));
  }
}

function* refreshRatingsProductsSaga({ payload: { refreshing, page, providerId } }: Action<IRefreshPayload>) {
  try {
    yield put(showRatingsRefreshing({ refreshing }));

    const { data: products } = yield call(() => userService.getUserRatingsProducts(page, providerId));

    yield put(refreshRatingsProductsSuccess({ products }));

    yield put(showRatingsRefreshing({ refreshing: false }));
  } catch (error) {
    reportService.reportError(error);
    yield put(showRatingsRefreshing({ refreshing: false }));
    yield put(refreshRatingsProductsError(error));
  }
}

function* getUserRatingsProvidersSaga({ payload: { page, pageInState } }: Action<IGetRatingsPayload>) {
  try {
    if (pageInState >= page && page) {
      return;
    }
    const { data: providers } = yield call(() => userService.getUserRatingsProviders(page));

    yield put(getUserRatingsProvidersSuccess({ providers: prepareRatingsProviders(providers?.content) }));
  } catch (error) {
    reportService.reportError(error);
    yield put(getUserRatingsProvidersError(error));
  }
}

function* refreshRatingsProvidersSaga({ payload: { refreshing, page } }: Action<IRefreshPayload>) {
  try {
    yield put(showRatingsRefreshing({ refreshing }));

    const { data: providers } = yield call(() => userService.getUserRatingsProviders(page));
    const preparedProviders = prepareRatingsProviders(providers?.content);

    yield put(
      refreshRatingsProvidersSuccess({
        providers: { ...providers, content: [...preparedProviders] },
      }),
    );

    yield put(showRatingsRefreshing({ refreshing: false }));
  } catch (error) {
    reportService.reportError(error);
    yield put(showRatingsRefreshing({ refreshing: false }));
    yield put(refreshRatingsProvidersError(error));
  }
}

export function* userRatingsSaga() {
  yield takeEvery(ACTIONS.GET_USER_RATINGS, getUserRatingsSaga);
  yield takeEvery(ACTIONS.GET_USER_RATINGS_PRODUCTS, getUserRatingsProductsSaga);
  yield takeEvery(ACTIONS.GET_USER_RATINGS_PROVIDERS, getUserRatingsProvidersSaga);
  yield takeEvery(ACTIONS.REFRESH_RATINGS_PRODUCTS, refreshRatingsProductsSaga);
  yield takeEvery(ACTIONS.REFRESH_RATINGS_PROVIDERS, refreshRatingsProvidersSaga);
}
