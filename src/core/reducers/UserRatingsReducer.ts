import { createAction, handleActions } from 'redux-actions';

import { IExtraGroupResponse } from 'core';
import { IRating } from 'core/types';

import { ACTIONS } from '../constants';
import { prepareProviders } from '../helpers';

export const getUserRatings = createAction(ACTIONS.GET_USER_RATINGS);
export const getUserRatingsSuccess = createAction(ACTIONS.GET_USER_RATINGS_SUCCESS);
export const getUserRatingsError = createAction(ACTIONS.GET_USER_RATINGS_ERROR);
export const getUserRatingsProducts = createAction(ACTIONS.GET_USER_RATINGS_PRODUCTS);
export const getUserRatingsProductsSuccess = createAction(ACTIONS.GET_USER_RATINGS_PRODUCTS_SUCCESS);
export const getUserRatingsProductsError = createAction(ACTIONS.GET_USER_RATINGS_PRODUCTS_ERROR);
export const getUserRatingsProviders = createAction(ACTIONS.GET_USER_RATINGS_PROVIDERS);
export const getUserRatingsProvidersSuccess = createAction(ACTIONS.GET_USER_RATINGS_PROVIDERS_SUCCESS);
export const getUserRatingsProvidersError = createAction(ACTIONS.GET_USER_RATINGS_PROVIDERS_ERROR);
export const showRatingsRefreshing = createAction(ACTIONS.SHOW_RATINGS_REFRESHING);
export const refreshRatingsProducts = createAction(ACTIONS.REFRESH_RATINGS_PRODUCTS);
export const refreshRatingsProductsSuccess = createAction(ACTIONS.REFRESH_RATINGS_PRODUCTS_SUCCESS);
export const refreshRatingsProductsError = createAction(ACTIONS.REFRESH_RATINGS_PRODUCTS_ERROR);
export const refreshRatingsProviders = createAction(ACTIONS.REFRESH_RATINGS_PROVIDERS);
export const refreshRatingsProvidersSuccess = createAction(ACTIONS.REFRESH_RATINGS_PROVIDERS_SUCCESS);
export const refreshRatingsProvidersError = createAction(ACTIONS.REFRESH_RATINGS_PROVIDERS_ERROR);
export const setIsInactiveShop = createAction(ACTIONS.SET_IS_INACTIVE_SHOP);

interface IPreparationTime {
  hour: number;
  minute: number;
  nano: number;
  second: number;
}

export interface IRateProduct {
  currency_code: string;
  id: number;
  location_name: string;
  logo_url: string;
  productName: string;
  preparation_time: IPreparationTime;
  price: number;
  provider_name: string;
  provider_id: number;
  rating: IRating;
  modifier_groups: IExtraGroupResponse[];
  provider_phone: string;
  custom_fields: any;
  user_rating: number;
  likes: number;
  available: boolean;
  description: string;
}

interface IRateProvider {
  id: number;
  location_name: string;
  logo_url: string;
  name: string;
  preparation_time: IPreparationTime;
  rating: number;
}

interface IRateProducts extends IPaginationParams {
  content: IRateProduct[] | null;
}

interface IRateProviders extends IPaginationParams {
  content: IRateProvider[] | null;
}

export interface IRatings {
  products: IRateProducts;
  providers: IRateProviders;
  refreshing: boolean;
  isInactiveShop: boolean;
}

const defaultState: IRatings = {
  products: {
    content: null,
    totalPages: 0,
    totalElements: 0,
    page: 0,
  },
  providers: {
    content: null,
    totalPages: 0,
    totalElements: 0,
    page: 0,
  },
  refreshing: false,
  isInactiveShop: false,
};

export const userRatingsReducer = handleActions<IRatings, any>(
  {
    [ACTIONS.GET_USER_RATINGS_SUCCESS]: (state: IRatings, { payload }) => {
      const { providers } = payload;

      const usersProviders: IRateProviders = {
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
    [ACTIONS.GET_USER_RATINGS_PRODUCTS_SUCCESS]: (
      state: IRatings,
      { payload: { products } }: { payload: IRatings },
    ): IRatings => {
      if (products == null) {
        return {
          ...state,
          products: {
            content: null,
            totalElements: 0,
            totalPages: 0,
            page: 0,
          },
        };
      }

      if (state.products.content !== null) {
        const ratingsProducts = [...state.products.content, ...products.content];

        return {
          ...state,
          products: { ...state.products, content: ratingsProducts, page: products.pageable.pageNumber },
        };
      }

      const usersProducts = {
        content: products.content,
        totalElements: products.totalElements,
        totalPages: products.totalPages,
        page: products.pageable.pageNumber,
      };

      return {
        ...state,
        products: usersProducts,
      };
    },
    [ACTIONS.REFRESH_RATINGS_PRODUCTS_SUCCESS]: (
      state: IRatings,
      { payload: { products } }: { payload: IRatings },
    ): IRatings => ({
      ...state,
      products,
    }),
    [ACTIONS.GET_USER_RATINGS_PROVIDERS_SUCCESS]: (
      state: IRatings,
      { payload: { providers } }: { payload: IRatings },
    ): IRatings => {
      const ratingsProviders = [...state.providers.content, ...providers.content];

      return {
        ...state,
        providers: {
          ...state.providers,
          content: prepareProviders(ratingsProviders),
          page: providers.pageable.pageNumber,
        },
      };
    },
    [ACTIONS.REFRESH_RATINGS_PROVIDERS_SUCCESS]: (
      state: IRatings,
      { payload: { providers } }: { payload: IRatings },
    ): IRatings => {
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
    [ACTIONS.SHOW_RATINGS_REFRESHING]: (
      state: IRatings,
      { payload: { refreshing } }: { payload: { refreshing: boolean } },
    ) => ({
      ...state,
      refreshing,
    }),
    [ACTIONS.SET_IS_INACTIVE_SHOP]: (state: IRatings, { payload: isInactiveShop }: { payload: boolean }) => ({
      ...state,
      isInactiveShop,
    }),
  },
  defaultState,
);
