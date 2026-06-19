import { takeEvery, select, call, put, all, spawn } from 'redux-saga/effects';
import { Action } from 'redux-actions';

import center from '@turf/center';
import { AllGeoJSON } from '@turf/helpers';

import { showProviderPreloader, IProvider, getProvidersListSuccess, ICategories, showRefreshing } from 'core';
import { getProvidersListSuccessPagination, setProviders } from 'core/reducers/ProvidersReducer';
import { reportService } from 'services/ReportService';
import { setPolygon, setRequestTypeProviders, RequestTypesProviders } from 'core/reducers/MapReducer';
import { IUserLocation } from 'core/types';
import { providersService } from 'services/ProvidersService';
import { getMyCoordinates, getMyCoordinatesSaga } from 'services/GeoLocationService';

import { getFilters, selectProvidersAndCategories, selectPolygon, selectUserLocation } from '../../selectors';
import { prepareProviders, parseFilters, changeToOrderTypes } from '../../helpers';
import { getAddressByCoordinatesSaga } from '../mapSaga';
import { ACTIONS } from '../../constants';

export function* navigatorProvidersByPolygonSaga() {
  try {
    try {
      const polygon: AllGeoJSON = yield select(selectPolygon);

      if (polygon) {
        const centerPolygon = center(polygon);
        yield spawn(() => getAddressByCoordinatesSaga(centerPolygon.geometry.coordinates));
      }
      const gps: boolean = yield select(({ map: { gpsAfterInfoScreen } }) => gpsAfterInfoScreen);

      if (!gps) {
        yield spawn(getProvidersByPolygonSagaWithoutCoordinates);
        return;
      }

      yield call(getMyCoordinatesSaga);

      yield call(getProvidersByPolygonSagaWithCoordinates);
    } catch {
      yield call(getProvidersByPolygonSagaWithoutCoordinates);
    }
  } catch (err) {
    reportService.reportError(err);
  }
}

function* getProvidersByPolygonSagaWithCoordinates() {
  try {
    const polygon: unknown = yield select(selectPolygon);
    const userLocation: IUserLocation = yield call(getMyCoordinates);

    if (polygon) {
      yield put(showProviderPreloader(true));
      yield put(setRequestTypeProviders(RequestTypesProviders.POLYGON));
      yield put(setPolygon(polygon));

      const {
        userPreparation,
        userRating,
        userSort,
        userIncompatible,
        userIsProvidersClosed,
        receiveTypes,
        reusableDishesOnly,
      } = yield select(getFilters);

      const filterConfig = {
        userPreparation: parseFilters(userPreparation) || '',
        userRating: parseFilters(userRating) || '',
        userSort: parseFilters(userSort) || 'Intelligent',
        userIncompatible,
        userIsProvidersClosed,
        orderTypes: changeToOrderTypes(receiveTypes),
        isActiveVessels: reusableDishesOnly,
      };

      const [res, favoriteRes] = yield all([
        call(() =>
          providersService.getCategoriesByPolygon({
            polygon,
            filterConfig,
            latitude: userLocation?.latitude,
            longitude: userLocation?.longitude,
          }),
        ),
        call(() =>
          providersService.getProvidersByPolygon({
            polygon,
            filterConfig,
            isFavorite: true,
            latitude: userLocation?.latitude,
            longitude: userLocation?.longitude,
          }),
        ),
      ]);

      if (res) {
        const {
          data: { content: categoryContent },
        } = res;

        const preparedProviders = categoryContent.reduce(
          (acc: { [key: string]: IProvider[] }, curr: any, index: number) => {
            return curr.providers.content.length
              ? {
                  ...acc,
                  [categoryContent[index].name]: {
                    providers: prepareProviders(curr.providers.content),
                    totalPages: curr.providers.totalPages,
                    page: curr.providers.number,
                    totalElements: curr.providers.totalElements,
                  },
                }
              : acc;
          },

          {},
        );

        const {
          data: {
            content: favoriteProviders,
            totalPages: favoriteTotalPages,
            totalElements: favoriteTotalElements,
            number: favoritePageNumber,
          },
        } = favoriteRes;

        yield put(
          setProviders({
            categories: [{ id: 0, name: 'Favorites' }, ...categoryContent],
            lists: {
              ['Favorites']: {
                providers: prepareProviders(favoriteProviders),
                totalPages: favoriteTotalPages,
                page: favoritePageNumber,
                totalElements: favoriteTotalElements,
              },
              ...preparedProviders,
            },
            showProviderPreloader: false,
          }),
        );
      }
    }

    return;
  } catch (error) {
    reportService.reportError(error);
    yield put(showProviderPreloader(false));
  }
}

function* getProvidersByPolygonSagaWithoutCoordinates() {
  try {
    const polygon = yield select(selectPolygon);

    if (polygon) {
      yield put(setRequestTypeProviders(RequestTypesProviders.POLYGON));
      yield put(showProviderPreloader(true));
      yield put(setPolygon(polygon));

      const {
        userPreparation,
        userRating,
        userSort,
        userIncompatible,
        userIsProvidersClosed,
        receiveTypes,
        reusableDishesOnly,
      } = yield select(getFilters);

      const filterConfig = {
        userPreparation: parseFilters(userPreparation) || '',
        userRating: parseFilters(userRating) || '',
        userSort: parseFilters(userSort) || 'Intelligent',
        userIncompatible,
        userIsProvidersClosed,
        orderTypes: changeToOrderTypes(receiveTypes),
        isActiveVessels: reusableDishesOnly,
      };

      const [res, favoritesRes]: [any, any] = yield all([
        call(() => providersService.getCategoriesByPolygon({ polygon, filterConfig, isFavorite: false })),
        call(() =>
          providersService.getProvidersByPolygon({
            polygon,
            filterConfig,
            isFavorite: true,
          }),
        ),
      ]);

      if (res) {
        const {
          data: { content: categoryContent },
        } = res;

        const preparedProviders = categoryContent.reduce(
          (acc: { [key: string]: IProvider[] }, curr: any, index: number) => {
            return curr.providers.content.length
              ? {
                  ...acc,
                  [categoryContent[index].name]: {
                    providers: prepareProviders(curr.providers.content),
                    totalPages: curr.providers.totalPages,
                    page: curr.providers.number,
                    totalElements: curr.providers.totalElements,
                  },
                }
              : acc;
          },

          {},
        );

        const {
          data: {
            content: favoriteProviders,
            totalPages: favoriteTotalPages,
            totalElements: favoriteTotalElements,
            number: favoritePageNumber,
          },
        } = favoritesRes;

        yield put(
          setProviders({
            categories: [{ id: 0, name: 'Favorites' }, ...categoryContent],
            lists: {
              ['Favorites']: {
                providers: prepareProviders(favoriteProviders),
                totalPages: favoriteTotalPages,
                page: favoritePageNumber,
                totalElements: favoriteTotalElements,
              },
              ...preparedProviders,
            },
            showProviderPreloader: false,
          }),
        );
      }
    }
  } catch (error) {
    reportService.reportError(error);
    yield put(showProviderPreloader(false));
  }
}

function* getRefreshProvidersByPolygonSaga({
  payload: { categoryName, page, pageInState },
}: Action<{ categoryName: string; page: number; pageInState: number }>) {
  try {
    const polygon = yield select(selectPolygon);
    const { categories } = yield select(selectProvidersAndCategories);
    const currentCategory = categories.find(({ name }: ICategories) => name === categoryName);

    if (pageInState >= page && page) {
      return;
    }

    if (polygon && currentCategory) {
      yield put(showRefreshing(true));
      yield put(setPolygon(polygon));

      const { id: categoryId, name } = currentCategory;
      const userLocation: IUserLocation = yield select(selectUserLocation);

      const {
        userPreparation,
        userRating,
        userSort,
        userIncompatible,
        userIsProvidersClosed,
        receiveTypes,
        reusableDishesOnly,
      } = yield select(getFilters);

      const filterConfig = {
        userPreparation: parseFilters(userPreparation) || '',
        userRating: parseFilters(userRating) || '',
        userSort: parseFilters(userSort) || 'Intelligent',
        userIncompatible,
        userIsProvidersClosed,
        orderTypes: changeToOrderTypes(receiveTypes),
        isActiveVessels: reusableDishesOnly,
      };

      if (categoryName === 'All') {
        const params = userLocation
          ? {
              polygon,
              filterConfig,
              page,
              ...userLocation,
            }
          : {
              polygon,
              filterConfig,
              page,
            };

        const {
          data: { content, totalPages, totalElements, number: pageNumber },
        } = yield call(() => providersService.getProvidersByPolygon(params));

        if (!page) {
          yield put(
            getProvidersListSuccess({
              [categoryName]: { providers: prepareProviders(content), totalPages, totalElements, page: pageNumber },
            }),
          );
        } else {
          yield put(
            getProvidersListSuccessPagination({
              categoryName,
              providers: prepareProviders(content),
              page: pageNumber,
            }),
          );
        }

        return;
      }

      const isFavorite = name === 'Favorites';

      const params = userLocation
        ? {
            polygon,
            filterConfig,
            isFavorite,
            page,
            categoryId,
            ...userLocation,
          }
        : {
            polygon,
            filterConfig,
            isFavorite,
            page,
            categoryId,
          };

      const {
        data: { content, totalPages, totalElements, number: pageNumber },
      } = yield call(() => providersService.getProvidersByPolygon(params));

      if (!page) {
        yield put(
          getProvidersListSuccess({
            [categoryName]: { providers: prepareProviders(content), totalPages, totalElements, page: pageNumber },
          }),
        );
      } else {
        yield put(
          getProvidersListSuccessPagination({
            categoryName,
            providers: prepareProviders(content),
            page: pageNumber,
          }),
        );
      }
    }
  } catch (error) {
    reportService.reportError(error);
  } finally {
    yield put(showRefreshing(false));
  }
}

export function* providersByPolygonSaga() {
  yield takeEvery(ACTIONS.GET_PROVIDERS_BY_POLYGON, navigatorProvidersByPolygonSaga);
  yield takeEvery(ACTIONS.REFRESH_PROVIDERS_BY_POLYGON, getRefreshProvidersByPolygonSaga);
}
