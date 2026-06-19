import { handleActions, createAction, Action } from 'redux-actions';
import { equals } from 'ramda';

import { ICard, ICoupon, IExtraGroup, INutritionIcon } from 'core';
import { ACTIONS } from '../constants';
import { IDeliverySettings, IDineInSettings, IStateRequestStatus, IVesselSettings, ReceiveType } from '../types';
import { IWorkingHours } from './ProvidersReducer';
import { getProductTotalSum } from 'helpers/cart';

export type PackagingType = 'CUSTOMER_OWN' | 'JULIENNE_VESSEL';

export interface ICartProduct {
  productName: string;
  price: number;
  count: number;
  currency: string;
  productId: number;
  extras?: IExtraGroup[];
  selectedExtras: IExtraGroup[];
  extraGroups: IExtraGroup[];
  product_price: number;
  imageUrl: string;
  custom_fields: { ingredients: INutritionIcon };
  vessel_settings: IVesselSettings;
  defaultExtras: IExtraGroup[];
  packaging_type?: PackagingType;
  productCount?: number;
}

export enum PickUpStatus {
  in = 'in',
  at = 'at',
}

export interface ICartProvider {
  providerName: string;
  products: ICartProduct[];
  isIncrementDisabled: boolean;
  time_zone: string;
  working_hours: IWorkingHours[];
  totalSum: number;
  includedVat: number;
  preparation_time: string;
  providerId: number;
  productId: number;
  country: string;
  has_delivery: boolean;
  delivery_conditions: string;
  providerTotalAmount: number;
  max_order_amount: number;
  delivery_settings?: IDeliverySettings;
  has_dine_in: boolean;
  dine_in_settings?: IDineInSettings;
  shop_phone: string;
}

export interface ICartProviderList extends ICartProvider {}

export interface ICartPickUp {
  [providerId: number]: {
    pickUpDate: string;
    startPickUpTime: string;
    pickUpTime: string;
  };
}

export enum PaymentType {
  STRIPE = 'STRIPE',
  PAYPAL = 'PAYPAL',
}

export interface ICart extends IStateRequestStatus {
  providers: ICartProviderList;
  currency: string;
  totalSum: number;
  grossSum: number;
  includedVat: number;
  paymentMethod: string | null;
  paymentType: PaymentType;
  showIndicator: boolean;
  discountAmount: number;
  couponError: string | null;
  providersPickUp: ICartPickUp;
  previousProviders: ICartProviderList;
  couponId: number | null;
  needCutlery: boolean;
  needBags: boolean;
  reducedCO2: boolean;
  tipsPercent: number;
  tipsAmount: number;
  comment: string;
  address: IAddress;
  isCalculate: boolean;
  showVesselHint: boolean;
  coupons: ICoupon[];
  saveAddress: boolean;
  receiveType: ReceiveType;
  amountOfGuests: number;
}

export interface IAddedProduct extends ICartProduct {
  providerId: number;
  providerName: string;
  preparation_time: string;
  time_zone: string;
  working_hours: IWorkingHours[];
  max_order_amount: number;
  provider_name?: string;
  providerTotalSum?: number;
  productTotalSum?: number;
  isShowMessage?: boolean;
  receiveType?: ReceiveType;
}

export interface IUpdateCart {
  newProviders: ICartProviderList;
  providerId?: number;
  shouldIncrementDisable?: boolean;
  isShowMessage?: boolean;
  currency?: string;
  selectedCoupon?: number;
}

export interface IAddress {
  firstName: string;
  secondName: string;
  address1: string;
  address2: string;
  zipCode: string;
  city: string;
  floor: string;
  company: string;
}

export type UpdatePickUpType = Action<{
  pickUpTime: string;
  providerId: number;
  pickUpDate: string;
  startPickUpTime?: string;
  providers: ICartProviderList;
}>;

export const addToCart = createAction<IAddedProduct>(ACTIONS.ADD_TO_CART);
export const addToCartError = createAction<IAddedProduct>(ACTIONS.ADD_TO_CART_ERROR);
export const updateCart = createAction(ACTIONS.UPDATE_CART);
export const updateCartSuccess = createAction(ACTIONS.UPDATE_CART_SUCCESS);
export const calculateCart = createAction(ACTIONS.CALCULATE_CART);
export const updateTotalSum = createAction(ACTIONS.UPDATE_TOTAL_SUM);
export const updateTotalSumError = createAction(ACTIONS.UPDATE_TOTAL_SUM_ERROR);
export const createOrder = createAction(ACTIONS.CREATE_ORDER);
export const resetCart = createAction(ACTIONS.RESET_CART);
export const updatePickUp = createAction(ACTIONS.UPDATE_PICKUP);
export const setCartPaymentMethod = createAction(ACTIONS.SET_CART_PAYMENT_METHOD);
export const createOrderSuccess = createAction(ACTIONS.CREATE_ORDER_SUCCESS);
export const createOrderError = createAction(ACTIONS.CREATE_ORDER_ERROR);
export const resetError = createAction(ACTIONS.RESET_ERROR);
export const getCart = createAction(ACTIONS.GET_CART);
export const getCartSuccess = createAction(ACTIONS.GET_CART_SUCCESS);
export const getCartError = createAction(ACTIONS.GET_CART_ERROR);
export const addToCartReorder = createAction(ACTIONS.ADD_TO_CART_REORDER);
export const setCoupon = createAction(ACTIONS.SET_COUPON);
export const calculateDiscount = createAction(ACTIONS.CALCULATE_DISCOUNT);
export const addCoupon = createAction(ACTIONS.ADD_COUPON);
export const setCouponError = createAction(ACTIONS.SET_COUPON_ERROR);
export const changeCartProvider = createAction(ACTIONS.CHANGE_CART_PROVIDER);
export const setAllCartExtras = createAction(ACTIONS.SET_ALL_CART_EXTRAS);
export const changeCartProduct = createAction(ACTIONS.CHANGE_CART_PRODUCT);
export const toggleCutlery = createAction(ACTIONS.TOGGLE_CUTLERY);
export const toggleBags = createAction(ACTIONS.TOGGLE_BAGS);
export const changeTipsPercent = createAction(ACTIONS.CHANGE_TIPS_PERCENT);
export const changeComment = createAction(ACTIONS.CHANGE_COMMENT);
export const changeReceiveType = createAction(ACTIONS.CHANGE_RECEIVE_TYPE);
export const changeAddress = createAction(ACTIONS.CHANGE_ADDRESS);
export const calcaluteCurrentCart = createAction(ACTIONS.CALCULATE_CURRENT_CART);
export const changeCartProductAmount = createAction(ACTIONS.CHANGE_CART_PRODUCT_AMOUNT);
export const changeReducedCO2 = createAction(ACTIONS.CHANGE_REDUCED_CO2);
export const changeProductPackaging = createAction(ACTIONS.CHANGE_PRODUCT_PACKAGING);
export const applyForAllProductPackaging = createAction(ACTIONS.APPLY_FOR_ALL_PRODUCT_PACKAGING);
export const setShowVesselHint = createAction(ACTIONS.SET_SHOW_VESSEL_HINT);
export const setCartCoupons = createAction(ACTIONS.SET_CART_COUPONS);
export const changeGuestsAmount = createAction(ACTIONS.CHANGE_GUESTS_AMOUNT);
export const acceptPayPalPayment = createAction(ACTIONS.ACCEPT_PAYPAL_PAYMENT);
export const toggleEcoGameValues = createAction(ACTIONS.TOGGLE_ECOGAME_VALUES);

const defaultEcoValues = {
  needCutlery: false,
  needBags: true,
  reducedCO2: false,
  showVesselHint: true,
};

const defaultState: ICart = {
  providers: {},
  currency: '',
  totalSum: 0,
  grossSum: 0,
  includedVat: 0,
  paymentMethod: null,
  success: false,
  error: null,
  loading: false,
  showIndicator: true,
  couponId: null,
  discountAmount: 0,
  couponError: null,
  providersPickUp: {},
  previousProviders: {},
  tipsPercent: 0,
  comment: '',
  tipsAmount: 0,
  isCalculate: false,
  address: { firstName: '', secondName: '', address2: '', address1: '', zipCode: '', company: '', city: '', floor: '' },
  coupons: [],
  saveAddress: true,
  receiveType: ReceiveType.pickUp,
  amountOfGuests: 1,
  paymentType: PaymentType.STRIPE,
  ...defaultEcoValues,
};

export const cartReducer = handleActions<ICart, any>(
  {
    [ACTIONS.UPDATE_TOTAL_SUM]: (
      state: ICart,
      {
        payload: {
          providers,
          totalSum,
          includedVat,
          discountAmount,
          currency,
          grossSum,
          tipsAmount,
          receiveType,
          coupons,
        },
      }: Action<{
        totalSum: number;
        includedVat: number;
        providers: ICartProviderList;
        discountAmount: number;
        currency: string;
        grossSum: number;
        tipsAmount: number;
        receiveType: ReceiveType;
        coupons: ICoupon[];
      }>,
    ) => {
      return {
        ...state,
        totalSum,
        includedVat,
        grossSum,
        error: null,
        providers,
        discountAmount,
        currency: state.currency || currency,
        previousProviders: state.providers,
        tipsAmount: state.providers.providerId !== providers.providerId ? 0 : tipsAmount || state.tipsAmount,
        needCutlery: state.providers.providerId !== providers.providerId ? false : state.needCutlery,
        tipsPercent: state.providers.providerId !== providers.providerId ? 0 : state.tipsPercent,
        comment: state.providers.providerId !== providers.providerId ? '' : state.comment,
        receiveType: receiveType || state.receiveType,
        coupons: coupons || state.coupons,
        isCalculate: false,
      };
    },
    [ACTIONS.UPDATE_TOTAL_SUM_ERROR]: (
      state: ICart,
      { payload: { error, providers, providerId, shouldIncrementDisable } },
    ) => {
      if (error) {
        const { message } = error;

        if (message.includes('fee')) {
          return { ...state, error };
        }

        if (message.includes('Actual tariff')) {
          return { ...state, error };
        }

        if (message === 'Order amount is too big.') {
          return {
            ...state,
            error: { ...error, providerId },
            providers: {
              ...state.providers,
              [providerId]: { ...state.providers, isIncrementDisabled: shouldIncrementDisable },
            },
          };
        }

        if (message === 'orders must not be empty') {
          return {
            ...state,
            error,
            totalSum: 0,
            includedVat: 0,
            providers: {
              ...providers,
              totalSum: 0,
              includedVat: 0,
            },
          };
        }

        return {
          ...state,
          error,
          providers: state.previousProviders,
        };
      }

      return state;
    },
    [ACTIONS.RESET_CART]: (_state: ICart) => ({ ...defaultState }),
    [ACTIONS.UPDATE_PICKUP]: (
      state: ICart,
      { payload: { pickUpTime, providerId, pickUpDate, startPickUpTime, providers } }: UpdatePickUpType,
    ) => ({
      ...state,
      providers: providers || state.providers,
      providersPickUp: {
        ...state.providersPickUp,
        [providerId]: {
          pickUpTime,
          pickUpDate,
          startPickUpTime:
            startPickUpTime || (state?.providersPickUp && state?.providersPickUp[providerId]?.startPickUpTime),
        },
      },
    }),
    [ACTIONS.SET_CART_PAYMENT_METHOD]: (
      state: ICart,
      { payload: { type, paymentId } }: Action<{ type: PaymentType; paymentId: string }>,
    ) => ({
      ...state,
      paymentMethod: paymentId,
      paymentType: type,
    }),
    [ACTIONS.CREATE_ORDER]: (state: ICart) => ({ ...state, loading: true, error: null }),
    [ACTIONS.CREATE_ORDER_SUCCESS]: (state: ICart) => ({ ...state, loading: false, success: true, error: null }),
    [ACTIONS.CREATE_ORDER_ERROR]: (state: ICart, { payload: error }) => ({
      ...state,
      loading: false,
      error,
    }),
    [ACTIONS.RESET_ERROR]: (state: ICart) => ({ ...state, error: null, success: false }),

    [ACTIONS.GET_CART_SUCCESS]: (state: ICart, { payload }) => ({ ...state, ...payload, showIndicator: true }),
    [ACTIONS.SET_COUPON_ERROR]: (state: ICart, { payload: couponError }) => ({
      ...state,
      couponError,
    }),
    [ACTIONS.SET_COUPON]: (state: ICart, { payload: couponId }) => ({
      ...state,
      couponId,
      discountAmount: couponId ? state.discountAmount : 0,
    }),
    [ACTIONS.SET_ALL_CART_EXTRAS]: (
      state: ICart,
      {
        payload: { productId, selectedExtras, count, defaultExtras },
      }: Action<{ productId: number; selectedExtras: IExtraGroup[]; count?: number; defaultExtras: IExtraGroup[] }>,
    ) => {
      return {
        ...state,
        providers: {
          ...state.providers,
          products: state.providers.products.map(product =>
            product.productId === productId && equals(defaultExtras, product.defaultExtras)
              ? { ...product, defaultExtras: selectedExtras, extras: selectedExtras, count: count || product.count }
              : product,
          ),
        },
      };
    },
    [ACTIONS.TOGGLE_CUTLERY]: (state: ICart, { payload: needCutlery }) => ({ ...state, needCutlery }),
    [ACTIONS.TOGGLE_BAGS]: (state: ICart, { payload: needBags }) => {
      return { ...state, needBags };
    },
    [ACTIONS.CHANGE_RECEIVE_TYPE]: (state: ICart, { payload: receiveType }) => ({
      ...state,
      receiveType,
      reducedCO2: receiveType !== ReceiveType.delivery,
    }),
    [ACTIONS.TOGGLE_ECOGAME_VALUES]: (
      state: ICart,
      {
        payload: { needCutlery, receiveType, needBags, reducedCO2 },
      }: Action<{ needCutlery: boolean; receiveType: ReceiveType; needBags: boolean; reducedCO2: boolean }>,
    ) => ({
      ...state,
      needCutlery,
      receiveType,
      needBags,
      reducedCO2: receiveType !== ReceiveType.delivery && reducedCO2,
    }),
    [ACTIONS.CHANGE_REDUCED_CO2]: (state: ICart, { payload: reducedCO2 }) => ({ ...state, reducedCO2 }),
    [ACTIONS.CHANGE_TIPS_PERCENT]: (state: ICart, { payload: tipsPercent }) => ({
      ...state,
      tipsPercent,
      tipsAmount: tipsPercent === 0 ? 0 : state.tipsAmount,
    }),
    [ACTIONS.CHANGE_COMMENT]: (state: ICart, { payload: comment }) => ({ ...state, comment }),
    [ACTIONS.SET_PROVIDER_RECEIVE_TYPE]: (
      state: ICart,
      { payload: { providerId, receiveType } }: Action<{ providerId: number; receiveType: ReceiveType }>,
    ) => ({ ...state, receiveType: state.providers.providerId === providerId ? receiveType : state.receiveType }),
    [ACTIONS.CHANGE_ADDRESS]: (
      state: ICart,
      { payload: { address, saveAddress } }: Action<{ address: IAddress; saveAddress: boolean }>,
    ) => ({
      ...state,
      address,
      saveAddress,
    }),
    [ACTIONS.CHANGE_CART_PROVIDER]: (state: ICart) => ({
      ...state,
      tipsAmount: 0,
      tipsPercent: 0,
      comment: '',
      couponId: null,
      coupons: [],
      ...defaultEcoValues,
    }),
    [ACTIONS.CHANGE_CART_PRODUCT_AMOUNT]: (state: ICart, { payload: { newProviders } }) => {
      const totalSum = newProviders.products.reduce((acc: number, product: ICartProduct) => {
        return acc + getProductTotalSum(product.price, product?.count, product.defaultExtras);
      }, 0);

      return totalSum === 0
        ? { ...defaultState, paymentMethod: state.paymentMethod }
        : {
            ...state,
            providers: newProviders,
            totalSum,
          };
    },
    [ACTIONS.CALCULATE_CURRENT_CART]: (state: ICart) => ({ ...state, isCalculate: true }),

    [ACTIONS.CHANGE_PRODUCT_PACKAGING]: (
      state: ICart,
      {
        payload: { type, isSelected, productId },
      }: Action<{ type: PackagingType; isSelected: boolean; productId: number }>,
    ) => {
      return {
        ...state,
        providers: {
          ...state.providers,
          products: state.providers.products.map(product =>
            product.productId === productId ? { ...product, packaging_type: isSelected ? type : undefined } : product,
          ),
        },
      };
    },
    [ACTIONS.APPLY_FOR_ALL_PRODUCT_PACKAGING]: (state, { payload: { type, isSelected } }) => {
      if (type === 'CUSTOMER_OWN') {
        return {
          ...state,
          providers: {
            ...state.providers,
            products: state.providers.products.map(product =>
              product.vessel_settings.is_available_for_customer_package &&
              !product.vessel_settings.is_available_for_julienne_vessels
                ? { ...product, packaging_type: isSelected ? type : undefined }
                : product,
            ),
          },
        };
      }

      return {
        ...state,
        providers: {
          ...state.providers,
          products: state.providers.products.map(product =>
            product.vessel_settings.is_available_for_julienne_vessels
              ? { ...product, packaging_type: isSelected ? type : undefined }
              : product,
          ),
        },
      };
    },
    [ACTIONS.SET_SHOW_VESSEL_HINT]: (state, { payload: showVesselHint }) => ({ ...state, showVesselHint }),
    [ACTIONS.CHANGE_GUESTS_AMOUNT]: (state, { payload: amountOfGuests }) => ({ ...state, amountOfGuests }),
  },
  defaultState,
);
