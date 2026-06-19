import { handleActions, createAction, Action } from 'redux-actions';

import { ACTIONS } from 'core/constants';
import { IProduct } from './ProductsReducer';
import { IRate } from '../helpers';
import { ICoordinates } from './UserFavoritesReducer';

import {
  IWorkingHoursCurrentInfo,
  IInfoStopAcceptingOrders,
  IKeyword,
  IDeliverySettings,
  ReceiveType,
  IDineInSettings,
} from 'core/types';

export interface IWorkingHours {
  closing_on: string;
  opening_on: string;
  day: string;
}

export type ProviderLikeAction = Action<{ categoryName: string; id: number; favorite: boolean }>;

export interface IProvider {
  id: number;
  name: string;
  favorite: boolean;
  address: string;
  preparationTime: string;
  description: string;
  likes: number;
  backgroundImage: string;
  infoStopAcceptingOrders?: IInfoStopAcceptingOrders;
  isOfflineTerminal: boolean;
  workingHours: IWorkingHours[];
  locationName: string;
  coordinates: ICoordinates;
  phone: string;
  postal_code: string;
  time_zone: string;
  max_order_amount: number;
  workingHoursCurrentInfo: IWorkingHoursCurrentInfo;
  distance: number;
  providerIconUrl: string;
  working_hours: IWorkingHours[];
  has_dine_in: boolean;
  provider_type: string;
  rating?: IRate;
  small_business?: boolean;
  keywords?: ICategories[];
  language?: string;
  legal_address?: string;
  legal_city?: string;
  legal_country?: string;
  legal_email_individual?: string;
  legal_postal_code?: string;
  local_court?: string;
  location_id?: number;
  max_preparation_time?: string;
  min_preparation_time?: string;
  can_eat_on_spot?: boolean;
  can_take_away?: boolean;
  city?: string;
  country?: string;
  email?: string;
  providerDistance?: { value: string; unit: string };
  has_delivery: boolean;
  delivery_conditions: string;
  receiveType: ReceiveType;
  is_active_vessels: boolean;
  loadProvidersAfterLink?: boolean;
  delivery_settings?: IDeliverySettings;
  is_any_product_allow_julienne_package: boolean;
  is_any_product_allow_own_customer_package: boolean;
  currency: string;
  dine_in_settings?: IDineInSettings;
  shop_phone?: string;
  announcement?: string;
}

export type ISearchProvider = IProvider & {
  products: IProduct[];
  data?: IProduct[];
};

export interface ICategories extends IKeyword {
  isCompatibleCategory: boolean;
}

export interface IPaginationParams {
  page: number;
  totalPages: number;
  totalElements?: number;
}

export type IProviderPagination = IPaginationParams & {
  providers: IProvider[];
};

export interface IProvidersList {
  [key: string]: IProviderPagination;
}

export interface IProviders {
  lists: { [key: string]: IProviderPagination };
  categories: ICategories[];
  focusedCategory: string;
  isRefreshing: boolean;
  isLoading: boolean;
  isSearchLoading: boolean;
  searchProviders: ISearchProvider[];
  searchText: string;
  searchProvidersPagination: { page: number; size: number; totalPages: number };
  currentLocation: { id: number; name: string } | null;
  loadProvidersAfterLink: boolean;
  shopSlug: string | null;
  showRatingsReminder: boolean | null;
}

export const getProvidersListSuccess = createAction(ACTIONS.GET_PROVIDERS_LIST_SUCCESS);
export const addToProviderFavorites = createAction(ACTIONS.ADD_TO_PROVIDER_FAVORITES);
export const saveCategories = createAction(ACTIONS.SAVE_CATEGORIES);
export const showRefreshing = createAction(ACTIONS.SHOW_PROVIDER_REFRESHING);
export const showProviderPreloader = createAction(ACTIONS.SHOW_PROVIDER_PRELOADER);
export const refreshProvidersList = createAction(ACTIONS.REFRESH_PROVIDER_LIST);
export const getSearchProviders = createAction(ACTIONS.GET_SEARCH_PROVIDERS);
export const saveSearchProviders = createAction(ACTIONS.SAVE_SEARCH_PROVIDERS);
export const saveSearchProvidersParamsPagination = createAction(ACTIONS.SAVE_SEARCH_PROVIDERS_PARAMS_PAGINATION);
export const getSearchProvidersPagination = createAction(ACTIONS.GET_SEARCH_PROVIDERS_PAGINATION);
export const saveSearchProvidersPagination = createAction(ACTIONS.SAVE_SEARCH_PROVIDERS_PAGINATION);
export const saveSearchProvidersPaginationError = createAction(ACTIONS.SAVE_SEARCH_PROVIDERS_PAGINATION_ERROR);
export const getProvidersListSuccessPagination = createAction(ACTIONS.GET_PROVIDERS_LIST_SUCCESS_PAGINATION);
export const getProvidersByPolygon = createAction(ACTIONS.GET_PROVIDERS_BY_POLYGON);
export const getProviderBySlug = createAction(ACTIONS.GET_PROVIDER_BY_SLUG);
export const setLoadingProvidersAfterLink = createAction(ACTIONS.SET_LOADING_PROVIDERS_AFTER_LINK);
export const setSlug = createAction(ACTIONS.SET_SHOP_SLUG);
export const setProviders = createAction(ACTIONS.SET_PROVIDERS);
export const toggleRatingReminder = createAction(ACTIONS.TOGGLE_RATINGS_REMINDER);

const defaultState: IProviders = {
  lists: {},
  categories: [],
  focusedCategory: '',
  isRefreshing: false,
  isLoading: true,
  isSearchLoading: false,
  searchProviders: [],
  searchText: '',
  searchProvidersPagination: { page: 0, size: 10, totalPages: 0 },
  currentLocation: { id: 0, name: 'Current location' },
  loadProvidersAfterLink: false,
  shopSlug: null,
  showRatingsReminder: null,
};

const update = (providers: IProviderPagination[], id: number) =>
  providers.map((provider: IProviderPagination) => {
    return provider.id === id
      ? {
          ...provider,
          favorite: !provider.favorite,
          likes: !provider.favorite ? provider.likes + 1 : provider.likes - 1,
        }
      : provider;
  });

export const providersReducer = handleActions<IProviders, any>(
  {
    [ACTIONS.GET_PROVIDERS_LIST_SUCCESS]: (state, { payload: list }) => {
      if (list === null) {
        return {
          ...state,
          lists: {},
          categories: [],
          focusedCategory: '',
        };
      }

      return {
        ...state,
        lists: { ...state.lists, ...list },
        searchProviders: list['All'].providers || [],
      };
    },
    [ACTIONS.SAVE_CATEGORIES]: (state, { payload: categories }) => ({ ...state, categories }),
    [ACTIONS.SHOW_PROVIDER_REFRESHING]: (state, { payload: isRefreshing }) => ({ ...state, isRefreshing }),
    [ACTIONS.SHOW_PROVIDER_PRELOADER]: (state, { payload: isLoading }) => ({ ...state, isLoading }),
    [ACTIONS.SAVE_SEARCH_PROVIDERS]: (state, { payload: searchProviders }) => ({
      ...state,
      searchProviders,
      isSearchLoading: false,
    }),

    [ACTIONS.ADD_TO_PROVIDER_FAVORITES]: (state, { payload: { id, favorite } }: ProviderLikeAction) => {
      const lists: IProvidersList = Object.keys(state.lists).reduce((acc: IProvidersList, category: string) => {
        const { providers } = state.lists[category];
        const likedProvider = providers.find(provider => provider.id === id);

        if (!likedProvider) {
          return acc;
        }

        const { Favorites } = state.lists;
        const newProviders = update(providers, id);

        const newFavoritesProviders = favorite
          ? Favorites.providers.filter(provider => provider.id !== id)
          : [{ ...likedProvider, favorite: true, likes: likedProvider.likes + 1 }, ...Favorites.providers];

        const newFavorites = {
          ...Favorites,
          totalElements: newFavoritesProviders.length,
          providers: newFavoritesProviders,
        };

        return {
          ...acc,
          [category]: { ...state.lists[category], providers: newProviders },
          Favorites: newFavorites,
        };
      }, state.lists);

      return {
        ...state,
        lists,
      };
    },
    [ACTIONS.SAVE_SEARCH_PROVIDERS_PARAMS_PAGINATION]: (
      state,
      { payload: { searchProviders, ...searchProvidersPagination } },
    ) => ({
      ...state,
      searchProvidersPagination,
      isSearchLoading: false,
      searchProviders: searchProviders || state.searchProviders,
    }),
    [ACTIONS.SAVE_SEARCH_PROVIDERS_PAGINATION]: (state, { payload: searchProviders }) => ({
      ...state,
      searchProviders: [...state.searchProviders, ...searchProviders],
    }),
    [ACTIONS.GET_PROVIDERS_LIST_SUCCESS_PAGINATION]: (state, { payload: { categoryName, providers, page } }) => {
      const lists: IProvidersList = Object.keys(state.lists).reduce((acc: IProvidersList, category: string) => {
        const currentProvider =
          category === categoryName
            ? {
                ...state.lists[category],
                providers: [...state.lists[category].providers, ...providers],
                page,
              }
            : state.lists[category];

        return {
          ...acc,
          [category]: { ...currentProvider },
        };
      }, {});

      return {
        ...state,
        lists,
        searchProviders: lists['All'].providers,
      };
    },

    [ACTIONS.SET_LOADING_PROVIDERS_AFTER_LINK]: state => ({
      ...state,
      loadProvidersAfterLink: !state.loadProvidersAfterLink,
    }),
    [ACTIONS.SET_SHOP_SLUG]: (state, { payload: shopSlug }) => ({
      ...state,
      shopSlug,
    }),
    [ACTIONS.SET_PROVIDERS]: (state, { payload: { categories, lists, showProviderPreloader = false } }) => ({
      ...state,
      lists,
      searchProviders: lists['All'].providers || state.searchProviders,
      categories,
      isLoading: showProviderPreloader,
    }),
    [ACTIONS.TOGGLE_RATINGS_REMINDER]: (state, { payload: showRatingsReminder }) => ({
      ...state,
      showRatingsReminder,
    }),
    [ACTIONS.GET_USER_RATINGS_SUCCESS]: (state, { payload }) => {
      const providers = payload?.providers?.content;

      if (providers) {
        const filteredContent = providers.filter(provider => provider.can_be_rated);

        if (filteredContent?.length > 0) {
          return {
            ...state,
            showRatingsReminder:
              typeof state.showRatingsReminder === 'boolean' && !state.showRatingsReminder
                ? state.showRatingsReminder
                : true,
          };
        }
      }

      return state;
    },
  },
  defaultState,
);
