import { createAction, handleActions, Action } from 'redux-actions';

import { ACTIONS } from '../constants';
import { IRate } from '../helpers';

export const addToProductFavorites = createAction(ACTIONS.ADD_TO_PRODUCT_FAVORITES);
export const addToProductFavoritesError = createAction(ACTIONS.ADD_TO_PRODUCT_FAVORITES_ERROR);
export const removeProductFromFavorites = createAction(ACTIONS.REMOVE_PRODUCT_FROM_FAVORITES);
export type GetProductsDetailsType = Action<IProductRowData[]>;

export type AddToFavoritesType = Action<{ providerId: number; productId: number }>;

export interface IAdditives {
  name: string;
  order: number;
  type: 'ADDITIVE';
  additives: Array<{ code: string; name: string }>;
}

export interface IAdditionalProductRating {
  score: number;
  score_counter: number;
}

export interface IOrderedWithProduct {
  id: number;
  name: string;
  background_url: string;
  rating: IAdditionalProductRating;
  price: number;
  preparation_time: string;
}

export interface INutritionIcon {
  id: number;
  name: string;
  icon_url: string;
  client_compatible: boolean;
}

export interface INutritionValue {
  id: number;
  name: string;
  value: number;
  unit: string;
}

export interface IProductRating {
  score: number;
  score_counter: number;
}

export interface IProductRowData {
  id: number;
  name: string;
  weight: number;
  description: string;
  rating: IProductRating;
  price: number;
  preparation_time: string;
  background_url: string;
  logo_url: string;
  custom_fields: ICustomFields[];
  currency: string;
  favorite: boolean;
  likes: number;
  providerName: string;
  providerId: number;
  available: boolean;
  non_availability_reason: string;
  extraGroups: IExtraGroup[];
  selectedExtras: IExtraGroup[];
}

interface IExtraCommon {
  name: string;
  price: number;
  product_price: number;
  available: boolean;
  count: number;
  currency_code: string;
  description: string;
}

export interface IExtra extends IExtraCommon {
  extra_id: number;
}

export interface IModifierItem extends IExtraCommon {
  item_id: number;
}

export interface IGroup {
  can_pick_same_items: boolean;
  count_items_to_select: number;
  description: string;
  id: number;
  is_required: boolean;
  name: string;
  is_pre_select_first_item: boolean;
}

export interface IExtraGroupResponse {
  modifierGroup: IGroup;
  items: IModifierItem[];
}

export interface IExtraGroup {
  extraGroup: IGroup;
  extras: IExtra[];
}

export type ProductRowPayload = Action<IProductRowData>;

interface IProduct {
  id: number;
  productName: string;
  weight: number;
  description: string;
  rating: IRate;
  price: number;
  preparationTime: string;
  custom_fields: ICustomFields[];
  currency: string;
  extraGroups?: IExtraGroup[];
  favorite: boolean;
  likes: number;
  available: boolean;
  providerId: number;
  providerName: string;
  nonAvailableReason: string;
  logo_url: string;
  background_url: string;
  serving_size?: number;
  serving_size_unit?: string;
  calories?: number;
  selectedExtras: IExtraGroup[];
  order: number;
}

interface ICustomField {
  name: string;
  icon_url: string;
  client_compatible: boolean;
  type: string;
  order?: number;
  value?: string;
}

interface ICustomFields {
  type: string;
  custom_fields: ICustomField[];
}

export interface IProductsDetails {
  products: { [key: number]: IProduct };
  defaultProducts: { [key: number]: IProduct };
  currentProductId: number | null;
  showHeader: boolean;
  error: Error | null;
  showRequired: boolean;
  isExtrasLoading: boolean;
  serving_size?: number;
  serving_size_unit?: string;
  calories?: number;
}

const defaultState = {
  products: {},
  defaultProducts: {},
  currentProductId: null,
  showHeader: false,
  error: null,
  showRequired: false,
  isExtrasLoading: false,
};

export const productsDetailsReducer = handleActions<IProductsDetails, any>(
  {
    [ACTIONS.ADD_TO_PRODUCT_FAVORITES]: (state: IProductsDetails, { payload: { productId } }: AddToFavoritesType) => {
      return {
        ...state,
        products: {
          ...state.products,
          [productId]: {
            ...state.products[productId],
            favorite: true,
            likes: state.products[productId].likes + 1,
          },
        },
      };
    },
    [ACTIONS.REMOVE_PRODUCT_FROM_FAVORITES]: (
      state: IProductsDetails,
      { payload: { productId } }: AddToFavoritesType,
    ) => {
      return {
        ...state,
        products: {
          ...state.products,
          [productId]: {
            ...state.products[productId],
            favorite: false,
            likes: state.products[productId].likes - 1,
          },
        },
      };
    },
    [ACTIONS.SET_CURRENT_PRODUCT_ID]: (state: IProductsDetails, { payload: currentProductId }: Action<number>) => ({
      ...state,
      currentProductId,
    }),
    [ACTIONS.SHOW_PRODUCT_DETAILS_HEADER]: (state: IProductsDetails, { payload: showHeader }: Action<boolean>) => ({
      ...state,
      showHeader,
    }),
    [ACTIONS.SHOW_REQUIRED_EXTRA_LABEL]: (
      state: IProductsDetails,
      { payload = true }: Action<boolean | undefined>,
    ) => ({
      ...state,
      showRequired: payload,
    }),
    [ACTIONS.GET_PRODUCTS_SUCCESS]: (state, { payload }) => {
      const { products, provider } = payload;

      const newStateProducts = Object.keys(products).reduce((acc: { [key: number]: IProduct }, key: string) => {
        const productsMap = products[key].reduce(
          (acc: { [key: number]: IProduct }, product: IProduct) => ({
            ...acc,
            [product.id]: { ...product, providerName: provider.name, providerId: provider.id, phone: provider.phone },
          }),
          {},
        );
        return { ...acc, ...productsMap };
      }, {});

      return {
        ...state,
        products: { ...state.products, ...newStateProducts },
        defaultProducts: { ...state.defaultProducts, ...newStateProducts },
        showRequired: false,
      };
    },
    [ACTIONS.RESET_PRODUCTS_DETAILS]: state => ({
      ...state,
      products: { ...state.defaultProducts },
      showRequired: false,
    }),
  },
  defaultState,
);
