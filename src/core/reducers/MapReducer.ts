import { ICoordinates } from 'core';
import { createAction, handleActions, Action } from 'redux-actions';

import { ACTIONS } from '../constants';

export const setPolygon = createAction(ACTIONS.SET_POLYGON);
export const setSelectedPin = createAction(ACTIONS.SET_SELECTED_PIN);
export const initProviders = createAction(ACTIONS.INIT_PROVIDERS);
export const notAvailableGPS = createAction(ACTIONS.GPS_NOT_AVAILABLE);
export const setMarkers = createAction(ACTIONS.SET_MARKERS);
export const getMarkers = createAction(ACTIONS.GET_MARKERS);
export const setProvidersSelectedLocation = createAction(ACTIONS.SET_PROVIDERS_SELECTED_LOCATION);
export const getUserLocationSuccess = createAction(ACTIONS.GET_USER_LOCATION_SUCCESS);
export const getClosestProvidersListByCoordinates = createAction(ACTIONS.GET_CLOSEST_PROVIDERS_LIST);
export const refreshClosestProvidersList = createAction(ACTIONS.REFRESH_CLOSEST_PROVIDER_LIST);
export const setRequestTypeProviders = createAction(ACTIONS.SET_REQUEST_TYPE_PROVIDERS);
export const refreshProvidersByPolygon = createAction(ACTIONS.REFRESH_PROVIDERS_BY_POLYGON);
export const gpsPermissionAction = createAction(ACTIONS.GPS_PERMISSION);
export const setGPSAfterInfoScreen = createAction(ACTIONS.SET_GPS_AFTER_INFO_SCREEN);
export const gpsBlockedPermissionAction = createAction(ACTIONS.GPS_BLOCKED_PERMISSION);
export const setDeniedGPSStatus = createAction(ACTIONS.SET_DENIED_GPS_STATUS);
export const addPotentialShopToFavorite = createAction(ACTIONS.ADD_POTENTIAL_SHOP_TO_FAVORITE);
export const withoutGPSAction = createAction(ACTIONS.WITHOUT_GPS);
export const setMapAddress = createAction(ACTIONS.SET_MAP_ADDRESS);
export const updateMap = createAction(ACTIONS.UPDATE_MAP);

export enum RequestTypesProviders {
  CLOSEST = 'CLOSEST',
  POLYGON = 'POLYGON',
}

interface IMapAddress {
  coordinates: ICoordinates;
  address: string;
}

export interface IMap {
  userLocation: any;
  polygon: any;
  selectedPin: any;
  markers: any;
  loading: boolean;
  searchLocations: any;
  providersSelectedLocation: any;
  requestTypeProviders: null | RequestTypesProviders;
  gpsAfterInfoScreen: boolean;
  deniedGPSStatus: boolean;
  mapAddress: IMapAddress | null;
}

export interface ILocationParams {
  latitude: number;
  longitude: number;
  distance?: number;
  query?: string;
}

const defaultState: IMap = {
  userLocation: null,
  polygon: null,
  selectedPin: null,
  markers: null,
  loading: false,
  searchLocations: null,
  providersSelectedLocation: null,
  requestTypeProviders: null,
  gpsAfterInfoScreen: true,
  deniedGPSStatus: false,
  mapAddress: null,
};

export const mapReducer = handleActions<IMap, any>(
  {
    [ACTIONS.SET_POLYGON]: (state: IMap, { payload: polygon }: Action<boolean>): IMap => ({
      ...state,
      polygon,
    }),
    [ACTIONS.SET_SELECTED_PIN]: (state: IMap, { payload: selectedPin }: Action<any>): IMap => ({
      ...state,
      selectedPin,
    }),
    [ACTIONS.SET_MARKERS]: (state: IMap, { payload: markers }: Action<any>): IMap => ({
      ...state,
      markers,
    }),
    [ACTIONS.SET_PROVIDERS_SELECTED_LOCATION]: (state, { payload: providersSelectedLocation }) => ({
      ...state,
      providersSelectedLocation,
    }),
    [ACTIONS.SET_REQUEST_TYPE_PROVIDERS]: (state, { payload: requestTypeProviders }) => ({
      ...state,
      requestTypeProviders,
    }),
    [ACTIONS.SET_GPS_AFTER_INFO_SCREEN]: (state, { payload: gpsAfterInfoScreen }) => ({
      ...state,
      gpsAfterInfoScreen,
    }),
    [ACTIONS.SET_DENIED_GPS_STATUS]: (state, { payload: deniedGPSStatus }) => ({
      ...state,
      deniedGPSStatus,
    }),
    [ACTIONS.SET_MAP_ADDRESS]: (state, { payload: mapAddress }) => ({
      ...state,
      mapAddress,
    }),
    [ACTIONS.GET_USER_LOCATION_SUCCESS]: (state, { payload: userLocation }) => ({
      ...state,
      userLocation,
    }),
    [ACTIONS.UPDATE_MAP]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
  },
  defaultState,
);
