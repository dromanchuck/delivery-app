import { handleActions, createAction, Action } from 'redux-actions';

import { IRate } from 'core/helpers';
import { ICartProduct, IExtraGroup, INutritionIcon, IProvider } from 'core';
import { IKeyword, IVesselSettings } from 'core/types';

import { ICategories } from './ProvidersReducer';
import { ACTIONS } from '../constants';

export interface IProduct {
  productName: string;
  price: number;
  preparationTime: string;
  rating?: IRate;
  id: number;
  currency: string;
  available: boolean;
  logo_url: string;
  description: string;
  favorite: boolean;
  likes: number;
  custom_fields: INutritionIcon;
  background_url: string;
  selectedExtras: IExtraGroup[];
  extraGroups: IExtraGroup[];
  defaultExtras: IExtraGroup[];
  serving_size: number;
  serving_size_unit: any;
  calories: any;
  count?: number;
  product_price?: number;
  vessel_settings?: IVesselSettings;
  keywords?: IKeyword[];
}

export type IProductWithProviderInfo = (IProduct | ICartProduct) & {
  providerName: string;
  providerId: number;
  preparation_time: string;
};

export interface IProducts {
  lists: { [key: string]: IProduct[] };
  categories: ICategories[];
  filteredCategories: ICategories[];
  focusedCategory: string;
  viewType: ProductsViewType;
  isRefreshing: boolean;
  isLoading: boolean;
  isShowAllProducts: boolean;
  allCompatibleProducts: boolean;
  allIncompatibleProducts: boolean;
  provider: IProvider | null;
}

export enum ProductsViewType {
  list = 'list',
  grid = 'grid',
}

export const getProductsRequest = createAction(ACTIONS.GET_PRODUCTS_REQUEST);
export const getProductsSuccess = createAction(ACTIONS.GET_PRODUCTS_SUCCESS);

export type SaveProductsType = Action<{
  products: { [key: string]: IProduct[] };
  categories: ICategories[];
  allCompatibleProducts: boolean;
  allIncompatibleProducts: boolean;
  isShowAllProducts: boolean;
  provider: IProvider;
}>;

export const refreshProductList = createAction(ACTIONS.REFRESH_PRODUCT_LIST);
export const refreshProductListSuccess = createAction(ACTIONS.REFRESH_PRODUCT_LIST_SUCCESS);
export const refreshProductListError = createAction(ACTIONS.REFRESH_PRODUCT_LIST_ERROR);
export const showProductsRefreshing = createAction(ACTIONS.SHOW_PRODUCTS_REFRESHING);
export const setIsShowAllProducts = createAction(ACTIONS.SET_IS_SHOW_ALL_PRODUCTS);
export const setCurrentProvider = createAction(ACTIONS.SET_CURRENT_PROVIDER);
export const setProviderDelivery = createAction(ACTIONS.SET_PROVIDER_RECEIVE_TYPE);

const defaultStates: IProducts = {
  lists: {},
  categories: [],
  filteredCategories: [],
  focusedCategory: '',
  viewType: ProductsViewType.list,
  isRefreshing: false,
  isLoading: true,
  isShowAllProducts: false,
  allCompatibleProducts: true,
  allIncompatibleProducts: false,
  provider: null,
};

export const productsReducer = handleActions<IProducts, any>(
  {
    [ACTIONS.GET_PRODUCTS_SUCCESS]: (
      state: IProducts,
      {
        payload: { categories, products, allCompatibleProducts, allIncompatibleProducts, isShowAllProducts, provider },
      }: SaveProductsType,
    ) => {
      return {
        ...state,
        lists: products,
        categories,
        isLoading: false,
        provider,
        isShowAllProducts: isShowAllProducts !== undefined ? isShowAllProducts : state.isShowAllProducts,
        filteredCategories: (isShowAllProducts !== undefined ? isShowAllProducts : state.isShowAllProducts)
          ? categories
          : categories.filter(({ isCompatibleCategory }) => isCompatibleCategory),
        allCompatibleProducts,
        allIncompatibleProducts,
      };
    },
    [ACTIONS.SHOW_PRODUCTS_REFRESHING]: (state: IProducts, { payload: isRefreshing }) => ({
      ...state,
      isRefreshing,
    }),
    [ACTIONS.GET_PROVIDERS_LIST_SUCCESS]: (state: IProducts) => ({
      ...state,
      lists: {},
      categories: [],
      filteredCategories: [],
      showProviderHeader: true,
      isLoading: true,
      provider: null,
    }),
    [ACTIONS.REFRESH_PRODUCT_LIST_SUCCESS]: (
      state: IProducts,
      { payload: { categoryName, products } }: Action<{ categoryName: string; products: IProduct[] }>,
    ) => ({ ...state, lists: { ...state.lists, [categoryName]: products } }),
    [ACTIONS.GET_PRODUCTS_REQUEST]: (state: IProducts) => {
      return { ...state, isLoading: true };
    },
    [ACTIONS.SET_IS_SHOW_ALL_PRODUCTS]: (state: IProducts, { payload: isShowAllProducts }: Action<boolean>) => {
      return {
        ...state,
        isShowAllProducts,
        filteredCategories: !isShowAllProducts
          ? state.categories?.filter(({ isCompatibleCategory }) => isCompatibleCategory)
          : state.categories,
      };
    },
    [ACTIONS.SAVE_SEARCH_PROVIDERS_PARAMS_PAGINATION]: (
      state: IProducts,
      { payload: isShowAllProducts }: Action<boolean>,
    ) => {
      return {
        ...state,
        isShowAllProducts,
        filteredCategories: state.categories?.filter(({ isCompatibleCategory }) => isCompatibleCategory),
      };
    },
    [ACTIONS.ALL_COMPATIBLE_PRODUCTS]: (state: IProducts, { payload: allCompatibleProducts }) => {
      return { ...state, allCompatibleProducts };
    },
    [ACTIONS.ALL_INCOMPATIBLE_PRODUCTS]: (state: IProducts, { payload: allIncompatibleProducts }) => {
      return { ...state, allIncompatibleProducts };
    },

    [ACTIONS.SET_CURRENT_PROVIDER]: (state: IProducts, { payload: provider }: Action<IProvider>) => ({
      ...state,
      provider,
    }),
    [ACTIONS.SET_PROVIDER_RECEIVE_TYPE]: (state: IProducts, { payload: { receiveType } }) => ({
      ...state,
      provider: state.provider ? { ...state.provider, receiveType } : null,
    }),
    [ACTIONS.CHANGE_RECEIVE_TYPE]: (state: IProducts, { payload: receiveType }) => ({
      ...state,
      provider: state.provider ? { ...state.provider, receiveType } : null,
    }),
  },
  defaultStates,
);
