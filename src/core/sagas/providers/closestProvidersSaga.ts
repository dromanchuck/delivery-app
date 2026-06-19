import { takeEvery, select, call, put, all } from 'redux-saga/effects';
import { Action } from 'redux-actions';

import { providersService } from 'services/ProvidersService';
import { getMyCoordinates, getMyCoordinatesCheck } from 'services/GeoLocationService';

import {
  showProviderPreloader,
  IProvider,
  getProvidersListSuccess,
  ICategories,
  showRefreshing,
  setProviders,
  updateMap,
  IAddress,
} from 'core';

import { getProvidersListSuccessPagination } from 'core/reducers/ProvidersReducer';
import { reportService } from 'services/ReportService';
import { selectDistance } from 'core/selectors/LocationSelectors';
import { RequestTypesProviders, ILocationParams } from 'core/reducers/MapReducer';

import { getFilters, selectLocations, selectProvidersAndCategories } from '../../selectors';
import { getAddressByCoordinatesSaga } from '../mapSaga';
import { prepareProviders, parseFilters, changeToOrderTypes } from '../../helpers';
import { ACTIONS } from '../../constants';

export function* getClosestProvidersCategories() {
  try {
    const gps: boolean = yield select(({ map: { gpsAfterInfoScreen } }) => gpsAfterInfoScreen);

    if (!gps) {
      yield put(showProviderPreloader(false));
    }

    try {
      const distance: number = yield select(selectDistance);

      yield call(getMyCoordinatesCheck);
      const { latitude, longitude } = yield call(getMyCoordinates);
      const mapAddress: IAddress = yield call(() => getAddressByCoordinatesSaga([longitude, latitude]));

      yield put(
        updateMap({
          userLocation: { latitude, longitude },
          requestTypeProviders: RequestTypesProviders.CLOSEST,
          mapAddress,
        }),
      );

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
        call(() =>
          providersService.getCategoriesByCoordinates({
            latitude,
            longitude,
            distance,
            filterConfig,
          }),
        ),
        call(() =>
          providersService.getProvidersByCategoryAndCoordinates({
            latitude,
            longitude,
            filterConfig,
            isFavorite: true,
            distance,
          }),
        ),
      ]);

      if (res) {
        const {
          data: { content: categoryContent },
        } = res;

        const preparedCategories = categoryContent.reduce(
          (acc: [], curr: any) => {
            return curr.providers.content.length ? [...acc, curr] : acc;
          },

          [],
        );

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
            lists: {
              ['Favorites']: {
                providers: prepareProviders(favoriteProviders),
                totalPages: favoriteTotalPages,
                page: favoritePageNumber,
                totalElements: favoriteTotalElements,
              },
              ...preparedProviders,
            },
            categories: [{ id: 0, name: 'Favorites' }, ...preparedCategories],
            showProviderPreloader: false,
          }),
        );
      }
    } catch {
      const { mapCoordinates } = yield select(selectLocations);

      if (mapCoordinates) {
        yield call(() => getClosestProvidersWithoutGPSCategories(mapCoordinates));
      }
    }
  } catch (err) {
    reportService.reportError(err);
  }
}

function* refreshProvidersListCoordinatesSaga({
  payload: { categoryName, page, pageInState },
}: Action<{ categoryName: string; page: number; pageInState: number }>) {
  const { categories } = yield select(selectProvidersAndCategories);
  const currentCategory = categories.find(({ name }: ICategories) => name === categoryName);

  if (pageInState >= page && page) {
    return;
  }

  try {
    if (currentCategory) {
      const { id: categoryId, name } = currentCategory;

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
        userSort: parseFilters(userSort) || 'rating,asc',
        userIncompatible,
        userIsProvidersClosed,
        orderTypes: changeToOrderTypes(receiveTypes),
        isActiveVessels: reusableDishesOnly,
      };

      const { latitude, longitude } = yield call(getMyCoordinates);
      const distance: number = yield select(selectDistance);

      if (categoryName === 'All') {
        const {
          data: { content, totalPages, totalElements, number: pageNumber },
        } = yield call(() =>
          providersService.getProvidersByCategoryAndCoordinates({
            latitude,
            longitude,
            filterConfig,
            page,
            distance,
          }),
        );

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

      const userPosition: ILocationParams = yield call(getMyCoordinates);

      const {
        data: { content, totalPages, totalElements, number: pageNumber },
      } = yield call(() =>
        providersService.getProvidersByCategoryAndCoordinates({
          latitude: userPosition?.latitude,
          longitude: userPosition?.longitude,
          filterConfig,
          isFavorite,
          categoryId: isFavorite ? '' : categoryId,
          page,
          distance,
        }),
      );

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
  } catch (e) {
    reportService.reportError(e);
  } finally {
    yield put(showRefreshing(false));
  }
}

export function* getClosestProvidersWithoutGPSCategories(defaultCoordinates: { latitude: number; longitude: number }) {
  try {
    const { latitude, longitude } = defaultCoordinates;

    const distance: number = yield select(selectDistance);
    const mapAddress: IAddress = yield call(() => getAddressByCoordinatesSaga([longitude, latitude]));

    yield put(showProviderPreloader(true));
    yield put(updateMap({ mapAddress, requestTypeProviders: RequestTypesProviders.CLOSEST }));

    const {
      userPreparation,
      userRating,
      userSort,
      userIncompatible,
      userIsProvidersClosed,
      receiveTypes,
      reusableDishesOnly,
    } = yield select(getFilters);

    const sortField = parseFilters(userSort);

    const filterConfig = {
      userPreparation: parseFilters(userPreparation) || '',
      userRating: parseFilters(userRating) || '',
      userSort: (sortField === 'distance' ? 'rating' : sortField) || 'Intelligent',
      userIncompatible,
      userIsProvidersClosed,
      orderTypes: changeToOrderTypes(receiveTypes),
      isActiveVessels: reusableDishesOnly,
    };

    const [res, favoritesRes]: [any, any] = yield all([
      call(() => providersService.getCategoriesByCoordinates({ latitude, longitude, distance, filterConfig })),
      call(() =>
        providersService.getProvidersByCategoryAndCoordinates({
          latitude,
          longitude,
          filterConfig,
          isFavorite: true,
          distance,
        }),
      ),
    ]);

    if (res) {
      const {
        data: { content: categoryContent },
      } = res;

      const preparedCategories = categoryContent.reduce(
        (acc: [], curr: any) => {
          return curr.providers.content.length ? [...acc, curr] : acc;
        },

        [],
      );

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
          lists: {
            ['Favorites']: {
              providers: prepareProviders(favoriteProviders),
              totalPages: favoriteTotalPages,
              page: favoritePageNumber,
              totalElements: favoriteTotalElements,
            },
            ...preparedProviders,
          },
          categories: [{ id: 0, name: 'Favorites' }, ...preparedCategories],
          showProviderPreloader: false,
        }),
      );
    }
  } catch (err) {
    reportService.reportError(err);
    yield put(showProviderPreloader(false));
  }
}

export function* refreshClosestProvidersWithoutGPSSaga(payload: {
  categoryName: string;
  page: number;
  pageInState: number;
}) {
  const { categoryName, page, pageInState } = payload;
  const { categories } = yield select(selectProvidersAndCategories);
  const currentCategory = categories.find(({ name }: ICategories) => name === categoryName);

  if (pageInState >= page && page) {
    return;
  }

  try {
    if (currentCategory) {
      const { id: categoryId, name } = currentCategory;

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
        userSort: parseFilters(userSort) || 'rating,asc',
        userIncompatible,
        userIsProvidersClosed,
        orderTypes: changeToOrderTypes(receiveTypes),
        isActiveVessels: reusableDishesOnly,
      };

      const { mapCoordinates } = yield select(selectLocations);

      const distance: number = yield select(selectDistance);

      if (categoryName === 'All') {
        const {
          data: { content, totalPages, totalElements, number: pageNumber },
        } = yield call(() =>
          providersService.getProvidersByCategoryAndCoordinates({
            latitude: mapCoordinates?.latitude,
            longitude: mapCoordinates?.longitude,
            filterConfig,
            page,
            distance,
          }),
        );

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

      const {
        data: { content, totalPages, totalElements, number: pageNumber },
      } = yield call(() =>
        providersService.getProvidersByCategoryAndCoordinates({
          latitude: mapCoordinates?.latitude,
          longitude: mapCoordinates?.longitude,
          filterConfig,
          isFavorite,
          categoryId: isFavorite ? '' : categoryId,
          page,
          distance,
        }),
      );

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
  } catch (e) {
    reportService.reportError(e);
  } finally {
    yield put(showRefreshing(false));
  }
}

export function* closestProvidersSaga() {
  yield takeEvery(ACTIONS.REFRESH_CLOSEST_PROVIDER_LIST, refreshProvidersListCoordinatesSaga);
  yield takeEvery(ACTIONS.GET_CLOSEST_PROVIDERS_LIST, getClosestProvidersCategories);
}
