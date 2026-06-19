import { User } from '@react-native-community/google-signin';
import {
  IAuthorization,
  IProviders,
  IFiltersState,
  IProducts,
  IProductsDetails,
  IUser,
  ISetNewPasswordState,
  ISendResetEmailState,
  ICart,
  IPayments,
  IFavorites,
  ILanguages,
  IMessages,
  IRatings,
  IOrders,
  IRouteMap,
  ITermsAndPolicies,
  IBootsrap,
  IRecommendProvider,
  IComplaintState,
  ISearchProducts,
  IMap,
  PaymentMethodType,
  ILoadingReducerState,
  IErrorReducerState,
  ISuccessReducerState,
  INutritionsSettingState,
  ISettingsState,
  ICoupons,
  INotifications,
  IVessels,
  IWorkingHour,
} from 'core/reducers';
import { IRate } from './helpers';
import AppleUser from '@invertase/react-native-apple-authentication';

export interface IState {
  auth: IAuthorization;
  // location: ILocation;
  providers: IProviders;
  filters: IFiltersState;
  products: IProducts;
  productsDetails: IProductsDetails;
  // searchMap: ISearchMapState;
  user: IUser;
  setNewPassword: ISetNewPasswordState;
  sendResetEmail: ISendResetEmailState;
  cart: ICart;
  payments: IPayments;
  favorites: IFavorites;
  languages: ILanguages;
  messages: IMessages;
  ratings: IRatings;
  orders: IOrders;
  routeMap: IRouteMap;
  terms: ITermsAndPolicies;
  bootstrap: IBootsrap;
  recommendProvider: IRecommendProvider;
  complaint: IComplaintState;
  searchProducts: ISearchProducts;
  map: IMap;
  loading: ILoadingReducerState;
  error: IErrorReducerState;
  success: ISuccessReducerState;
  nutritionsSettings: INutritionsSettingState;
  settings: ISettingsState;
  coupons: ICoupons;
  notifications: INotifications;
  vessels: IVessels;
}

export interface IStateRequestStatus {
  success: boolean | null;
  error: Error | null;
  loading: boolean;
}

export interface ICurrencyType {
  [key: string]: string;
}

export const CurrencyType: ICurrencyType = {
  USD: '$',
  EUR: '€',
  AUD: 'A$',
};

export interface IProductCard {
  id: number;
  name: string;
  price: number;
  preparationTime: string;
  logo_url: string;
  rating?: IRate;
  currency: string;
  providerName: string;
  likes: number;
  description: string;
  imageUrl: string;
  available: boolean;
}

export type GoogleUser = User;

export type AppleUser = AppleUser.AppleAuthRequestResponse;

export interface ITokens {
  access_token: string;
  refresh_token: string;
}

export interface IFacebookUser {
  first_name: string;
  last_name: string;
  token: string;
  email: string;
  id: string;
}

export interface IFacebookResponseUser {
  name: string;
  id: string;
  email: string;
}

export enum PreparationStatuses {
  DRAFT = 'DRAFT',
  NEW = 'NEW',
  CANCELED_BY_CUSTOMER = 'CANCELED_BY_CUSTOMER',
  ACCEPTED = 'ACCEPTED',
  PREPARING = 'PREPARING',
  FINISHED = 'FINISHED',
  DELIVERED = 'DELIVERED',
  ABANDONED = 'ABANDONED',
  DECLINED = 'DECLINED',
  PICKED_UP = 'PICKED_UP',
  EXPIRED = 'EXPIRED',
  IN_DELIVERY = 'IN_DELIVERY',
  DELIVERY_FINISHED = 'DELIVERY_FINISHED',
  DINE_IN = 'DINE_IN',
  DINE_IN_FINISHED = 'DINE_IN_FINISHED',
}

export enum Notifications {
  MESSAGE = 'MESSAGE',
  ACTIVATION = 'ACTIVATION',
  ORDER_DECLINED = 'ORDER_DECLINED',
  ORDER_MANUAL_ACCEPT = ' ORDER_MANUAL_ACCEPT',
  ORDER_AUTO_ACCEPT = 'ORDER_AUTO_ACCEPT',
  ORDER_START_PREPARATION = 'ORDER_START_PREPARATION',
  ORDER_READY = 'ORDER_READY',
  ORDER_READY_REMIND = 'ORDER_READY_REMIND',
  ORDER_PICKED_UP = 'ORDER_PICKED_UP',
  ORDER_ABANDONED = 'ORDER_ABANDONED',
  ORDER_CANCELED_BY_CUSTOMER = 'ORDER_CANCELED_BY_CUSTOMER',
  ORDER_RATING_REMIND = 'ORDER_RATING_REMIND',
  ORDER_INVOICE_SENT = 'ORDER_INVOICE_SENT',
}

export interface INotification {
  type: Notifications;
}

interface IContentNotification {
  body: string;
  title: string;
}

export interface INotificationResponse<T extends INotification> {
  data: T;
  notificationId: string;
  notification: IContentNotification;
}

export interface IWorkingHoursCurrentInfo {
  isOpen: boolean;
  statusText: string;
  statusTime: string;
  nameDay: string;
  nextOpeningOn: string;
  unit?: string;
}

export type SupportedLocales = 'en' | 'de';

export interface IPaymentMethod {
  last_four: string;
  brand: string;
  payment_method_id: string;
  payment_method_type: PaymentMethodType;
}

export enum TypesOfMessages {
  success = 'success',
  error = 'error',
}

export interface IInfoStopAcceptingOrders {
  ordersStopped: boolean;
  status: string;
}

export interface IRating {
  score: number;
  score_counter: number;
}

export interface IDistance {
  value: string;
  unit: string;
}

export interface IVesselSettings {
  is_available_for_customer_package?: boolean;
  is_available_for_julienne_vessels?: boolean;
}

export interface IKeyword {
  icon_url?: string;
  description?: string;
  image_url?: string;
  type?: string;
  id: number;
  name: string;
}

export interface IDeliverySettings {
  conditions: string;
  cost: number;
  free_threshold: number;
  is_enabled: boolean;
  minimum_order_amount: number;
  zip_codes?: string[];
  time: string;
}

export interface IDineInSettings {
  conditions: string;
  is_enabled: boolean;
}

export enum ReceiveType {
  dineIn = 'Dine in',
  pickUp = 'Pick up',
  delivery = 'Delivery',
}

export interface IWorkingHoursInfo {
  date: number;
  day: string;
  is24h: boolean;
  isWorkInCurrentDay: boolean;
  nameDay: boolean;
  nextClosingOn: string;
  nextOpeningOn: string;
  providerActivity: IWorkingHourTime[];
  providerActivityNextDay: IWorkingHourTime[];
  providerActivityPrevDay: IWorkingHourTime[];
  timetable: string[];
}

export interface IWorkingHourTime {
  opening_on: string;
  closing_on: string;
}

export interface IWorkingHour extends IWorkingHourTime {
  day: string;
}

export interface IUserLocation {
  latitude: number;
  longitude: number;
}

export interface IPaginationParams {
  totalElements: number;
  totalPages: number;
  page: number;
}

export interface IOrderItem {
  product_id: number;
  quantity: number;
}
