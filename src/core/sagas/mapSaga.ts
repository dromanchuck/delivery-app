import { takeEvery, call, put, takeLatest, select, all, spawn } from 'redux-saga/effects';
import AsyncStorage from '@react-native-community/async-storage';
import { Position } from '@turf/helpers';

import {
  showProviderPreloader,
  setMarkers,
  setPolygon,
  ProviderLikeAction,
  setAfterInstallation,
  setIsAfterRegistration,
} from 'core';

import { reportService } from 'services/ReportService';
import { getGPSBlockedPermission, getGPSPermission, getMyCoordinates } from 'services/GeoLocationService';
import { navigate } from 'services/NavigationService';
import { providersService } from 'services/ProvidersService';

import {
  RequestTypesProviders,
  setDeniedGPSStatus,
  setGPSAfterInfoScreen,
  setProvidersSelectedLocation,
} from 'core/reducers/MapReducer';

import { selectDefaultLocationId } from 'core/selectors';
import { checkNotificationAfterInstall } from 'services/NotificationService';
import { setSlug } from 'core/reducers/ProvidersReducer';

import {
  selectRequestTypeProviders,
  selectGpsAfterInfoScreen,
  selectDeniedGPSStatus,
} from 'core/selectors/LocationSelectors';

import { mapService } from 'services/MapService';
import { changeSort } from 'core/reducers/FilterReducer';

import {
  getClosestProvidersCategories,
  getClosestProvidersWithoutGPSCategories,
} from './providers/closestProvidersSaga';

import { navigatorProvidersByPolygonSaga } from './providers/providersByPolygonSaga';
import { ACTIONS } from '../constants';
import { getUserRatingsSaga } from './userRatingsSaga';
import { startListeningToPush } from './pushNotificationsSaga';
import { getProviderBySlugSaga } from './providers/providersBySlugSaga';

export function* initProvidersSaga() {
  try {
    yield put(showProviderPreloader(true));
    const requestType: RequestTypesProviders = yield select(selectRequestTypeProviders);

    yield spawn(getUserRatingsSaga);

    if (requestType === RequestTypesProviders.CLOSEST || !requestType) {
      const gps: boolean = yield select(selectGpsAfterInfoScreen);

      if (!gps) {
        yield call(notAvailableGPSSaga);
        return;
      }

      yield all([call(getMyCoordinates), call(getClosestProvidersCategories)]);
    }

    if (requestType === RequestTypesProviders.POLYGON) {
      yield call(navigatorProvidersByPolygonSaga);
    }
  } catch (err) {
    yield call(notAvailableGPSSaga);
    reportService.reportError(err);
  } finally {
    const is_installed: string = yield call(AsyncStorage.getItem, 'is_installed');

    if (!is_installed) {
      const status: boolean = yield call(checkNotificationAfterInstall);
      const hasPushNotifications: string = yield call(AsyncStorage.getItem, 'hasPushNotifications');

      if (status && hasPushNotifications !== 'false') {
        yield call(startListeningToPush);
      }
    }

    yield call(() => AsyncStorage.setItem('is_installed', 'true'));

    const shopSlug: string = yield select(({ providers: { shopSlug } }) => shopSlug);

    if (shopSlug) {
      yield call(() => getProviderBySlugSaga({ type: '', payload: { shopSlug, loadProviders: true } }));
      yield put(setSlug(null));
    }

    yield call(AsyncStorage.setItem, 'gps', 'true');
  }
}

function* notAvailableGPSSaga() {
  try {
    const id: number = yield select(selectDefaultLocationId);

    const resLocationInfo: { data: any } = yield call(() => providersService.getLocationInfo({ locationId: id }));

    if (resLocationInfo) {
      const { data } = resLocationInfo;
      yield put(setProvidersSelectedLocation(data.content));

      const { coordinates } = data.coordinates;

      yield put(
        changeSort({
          rating: true,
          time: false,
          distance: false,
        }),
      );

      const defaultCoordinates = {
        latitude: coordinates[1],
        longitude: coordinates[0],
      };
      yield call(() => getClosestProvidersWithoutGPSCategories(defaultCoordinates));
    }
  } catch (err) {
    yield put(showProviderPreloader(false));
    reportService.reportError(err);
  }
}

function* getMarkers({ payload: polygon }: any) {
  try {
    yield put(setPolygon(polygon));
    const res = yield call(() => providersService.getMarkers(polygon));

    if (res) {
      yield put(setMarkers(res?.data));
    }
  } catch (err) {
    reportService.reportError(err);
  }
}

function* gpsPermissionSaga() {
  try {
    yield call(getGPSPermission);
    yield put(setGPSAfterInfoScreen(true));
  } catch (error) {
    yield put(setGPSAfterInfoScreen(false));
  } finally {
    yield put(setIsAfterRegistration(false));
    yield put(setAfterInstallation(false));
    navigate('ProvidersNavigator');

    const isInstalled: boolean = yield call(() => AsyncStorage.getItem('is_installed'));

    if (!isInstalled) {
      yield call(() => AsyncStorage.setItem('is_installed', 'true'));
    }

    yield call(initProvidersSaga);
  }
}

function* gpsStatusBlockedSaga() {
  try {
    const status: string = yield call(getGPSBlockedPermission);

    if (status === 'denied') {
      yield put(setDeniedGPSStatus(true));
    }

    if (status === 'granted') {
      yield put(setGPSAfterInfoScreen(true));

      yield call(initProvidersSaga);
    }
    const deniedStatus: string = yield select(selectDeniedGPSStatus);

    if (status === 'blocked' && !deniedStatus) {
      navigate('ManagerNotificationModals', { modalType: 'modalGPS' });
    }
  } catch (error) {}
}

function* addPotentialShopToFavoriteSaga({ payload: { id, favorite } }: ProviderLikeAction) {
  try {
    const action = favorite ? providersService.removeProviderFromFavorites : providersService.addProviderToFavorites;
    yield call(() => action.call(providersService, id));
  } catch (err) {
    reportService.reportError(err);
  }
}

function* withoutGPSSaga() {
  try {
    navigate('ProvidersNavigator');

    yield put(setGPSAfterInfoScreen(false));
    yield put(setIsAfterRegistration(false));
    yield put(setAfterInstallation(false));

    yield call(initProvidersSaga);
  } catch (err) {
    reportService.reportError(err);
  }
}

export function* getAddressByCoordinatesSaga(coordinates: Position) {
  try {
    const { data: addressData } = yield call(() => mapService.getLocationString(coordinates));

    const addresses = addressData.features.filter(
      (address: any) =>
        address.place_type[0] === 'address' ||
        address.place_type[0] === 'postcode' ||
        address.place_type[0] === 'place',
    );

    const address = {
      address: addresses[0].place_name,
      coordinates: {
        latitude: coordinates[1],
        longitude: coordinates[0],
      },
    };

    return address;
  } catch (err) {
    reportService.reportError(err);
  }
}

export function* mapSaga() {
  yield takeLatest(ACTIONS.INIT_PROVIDERS, initProvidersSaga);
  yield takeEvery(ACTIONS.GPS_NOT_AVAILABLE, notAvailableGPSSaga);
  yield takeLatest(ACTIONS.GET_MARKERS, getMarkers);
  yield takeEvery(ACTIONS.GPS_PERMISSION, gpsPermissionSaga);
  yield takeEvery(ACTIONS.GPS_BLOCKED_PERMISSION, gpsStatusBlockedSaga);
  yield takeEvery(ACTIONS.ADD_POTENTIAL_SHOP_TO_FAVORITE, addPotentialShopToFavoriteSaga);
  yield takeEvery(ACTIONS.WITHOUT_GPS, withoutGPSSaga);
}
