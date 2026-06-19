import { createAction, handleActions } from 'redux-actions';

import { IPaginationParams, IRating, IWorkingHour } from 'core/types';
import { ACTIONS } from '../constants';
import { prepareProviders } from '../helpers';

export const getUserFavorites = createAction(ACTIONS.GET_USER_FAVORITES);
export const getUserFavoritesSuccess = createAction(ACTIONS.GET_USER_FAVORITES_SUCCESS);
export const getUserFavoritesError = createAction(ACTIONS.GET_USER_FAVORITES_ERROR);
export const getMoreFavoritesProvidersSuccess = createAction(ACTIONS.GET_MORE_FAVORITES_PROVIDERS_SUCCESS);
export const getMoreFavoritesProvidersError = createAction(ACTIONS.GET_MORE_FAVORITES_PROVIDERS_ERROR);
export const getMoreFavoritesProviders = createAction(ACTIONS.GET_MORE_FAVORITES_PROVIDERS);
export const showFavoritesRefreshing = createAction(ACTIONS.SHOW_FAVORITES_REFRESHING);

interface IParentLocation {
  id: number;
  name: string;
}

export interface IFavoritesLocation {
  id: number;
  name: string;
  coordinates: ICoordinates;
  parents: IParentLocation[];
  icon_url: string;
  thumbnail_icon_url: string;
  parent_id: number;
  location_type_id: number;
}

interface IKeyword {
  id: number;
  name: string;
}

export interface ICoordinates {
  type: string;
  coordinates: number[];
}

export interface IFavoritesProduct {
  id: number;
  name: string;
  rating: IRating;
  favorite?: boolean;
  likes: number;
  price: number;
  currency: string;
  background_url?: string;
  provider_id: number;
  provider_name: string;
  location: IFavoritesLocation;
  logo_url: string;
  icon_url?: string;
  preparation_time?: string;
  available: boolean;
}

export interface IFavoritesProvider {
  id: number;
  name: string;
  address: string;
  rating: IRating;
  likes: number;
  keywords: IKeyword[];
  coordinates: ICoordinates;
  logo_url: string;
  location_name: string;
  legal_information: string;
  preparation_time: string;
  working_hours: IWorkingHour[];
  can_eat_on_spot: boolean;
  can_take_away: boolean;
  currency: string;
  favorite: boolean;
}

interface IProducts extends IPaginationParams {
  content: IFavoritesProduct[];
}

interface IProviders extends IPaginationParams {
  content: IFavoritesProvider[];
}

export interface IFavorites {
  products: IProducts;
  providers: IProviders;
  refreshing: boolean;
}

const defaultState: IFavorites = {
  products: {
    content: [],
    totalElements: 0,
    totalPages: 0,
    page: 0,
  },
  providers: {
    content: [],
    totalElements: 0,
    totalPages: 0,
    page: 0,
  },
  refreshing: false,
};

export const userFavoritesReducer = handleActions<IFavorites, any>(
  {
    [ACTIONS.GET_USER_FAVORITES_SUCCESS]: (state: IFavorites, { payload }: { payload: IFavorites }): IFavorites => {
      const { providers } = payload;

      const usersProviders = {
        content: prepareProviders(providers.content),
        totalElements: providers.totalElements,
        totalPages: providers.totalPages,
        page: providers.pageable.pageNumber,
      };

      return {
        ...state,
        providers: usersProviders,
      };
    },

    [ACTIONS.GET_MORE_FAVORITES_PROVIDERS_SUCCESS]: (
      state: IFavorites,
      { payload: { providers } }: { payload: IFavorites },
    ): IFavorites => {
      const favoriteProviders = [...state.providers.content, ...providers.content];

      return {
        ...state,
        providers: {
          ...state.providers,
          content: prepareProviders(favoriteProviders),
          page: providers.pageable.pageNumber,
        },
      };
    },
    [ACTIONS.SHOW_FAVORITES_REFRESHING]: (
      state: IFavorites,
      { payload: { refreshing } }: { payload: { refreshing: boolean } },
    ) => ({
      ...state,
      refreshing,
    }),
    [ACTIONS.ADD_TO_PROVIDER_FAVORITES]: (state: IFavorites, { payload: { id, favorite } }) => {
      const newProviders = state.providers.content.map(item =>
        item.id === id ? { ...item, favorite: !favorite } : item,
      );

      return { ...state, providers: { ...state.providers, content: newProviders } };
    },
  },
  defaultState,
);
