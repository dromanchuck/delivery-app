import { select, call, put, takeLatest } from 'redux-saga/effects';
import { Action } from 'redux-actions';

import { ACTIONS } from '../../constants';
import { providersService } from 'services/ProvidersService';
import { prepareSearchProviders } from '../../helpers';
import { saveSearchProvidersPaginationError, saveSearchProvidersPagination } from 'core';
import { saveSearchProvidersParamsPagination } from 'core/reducers/ProvidersReducer';
import { reportService } from 'services/ReportService';
import { selectUserLocation, selectSearchProviders } from '../../selectors';

import { debounceWithRace } from '../commonSagas';

function* getSearchProvidersSaga({
  payload: { searchText, page, providerIds },
}: Action<{ searchText: string; page: number; providerIds: number[] }>) {
  try {
    const userLocation = yield select(selectUserLocation);

    const response = yield call(() =>
      providersService.getSearchProviders({
        searchText: searchText.trim().toLocaleLowerCase(),
        page,
        size: 10,
        longitude: userLocation?.longitude || 0,
        latitude: userLocation?.latitude || 0,
        providerIds,
      }),
    );

    if (!response || !response.data) {
      return;
    }

    const { data } = response;

    if (!data) {
      return;
    }

    const {
      content,
      totalPages,
      totalElements,
      pageable: { pageNumber, pageSize },
    } = data;

    const providers = prepareSearchProviders(content, searchText);

    yield put(
      saveSearchProvidersParamsPagination({
        page: pageNumber,
        size: pageSize,
        totalPages,
        totalElements,
        searchProviders: providers,
      }),
    );
  } catch (e) {
    reportService.reportError(e);
    yield put(saveSearchProvidersPaginationError(e));
  }
}

function* getSearchProvidersSagaPagination({
  payload: { searchText, page, providerIds },
}: Action<{ searchText: string; page: number; providerIds: number[] }>) {
  try {
    const {
      searchProvidersPagination: { page: pageInStore },
    } = yield select(selectSearchProviders);

    if (page === pageInStore) {
      return;
    }
    const response = yield call(() => providersService.getSearchProviders({ searchText, page, size: 10, providerIds }));

    if (!response || !response.data) {
      return;
    }

    const { data } = response;

    if (!data) {
      return;
    }

    const {
      content,
      totalPages,
      totalElements,
      pageable: { pageNumber, pageSize },
    } = data;

    const providers = prepareSearchProviders(content, searchText);

    yield put(saveSearchProvidersPagination(providers));
    yield put(saveSearchProvidersParamsPagination({ page: pageNumber, size: pageSize, totalPages, totalElements }));
  } catch (e) {
    reportService.reportError(e);
    yield put(saveSearchProvidersPaginationError(e));
  }
}

export function* searchProvidersSaga() {
  yield* debounceWithRace(ACTIONS.GET_SEARCH_PROVIDERS, getSearchProvidersSaga, ACTIONS.GET_SEARCH_PROVIDERS);
  yield* takeLatest(ACTIONS.GET_SEARCH_PROVIDERS_PAGINATION, getSearchProvidersSagaPagination);
}
