import { IAddress } from 'core';
import { createAction, handleActions, Action } from 'redux-actions';

import { ACTIONS } from '../constants';

export const sendEmailSuccess = createAction(ACTIONS.SEND_EMAIL_SUCCESS);
export const sendEmail = createAction(ACTIONS.SEND_EMAIL_REQUEST);
export const sendEmailFailure = createAction(ACTIONS.SEND_EMAIL_FAILURE);
export const sendRegistrationData = createAction(ACTIONS.SEND_REGISTRATION_DATA);
export const getGuestToken = createAction(ACTIONS.GET_GUEST_TOKEN);
export const getGuestTokenError = createAction(ACTIONS.GET_GUEST_TOKEN_ERROR);
export const onSubmitAuthAction = createAction(ACTIONS.SUBMIT_SIGNIN);
export const onSubmitAuthActionError = createAction(ACTIONS.SUBMIT_SIGNIN_ERROR);
export const logOutAction = createAction(ACTIONS.LOG_OUT);
export const deleteAccountAction = createAction(ACTIONS.DELETE_ACCOUNT);
export const deleteAccountSuccess = createAction(ACTIONS.DELETE_ACCOUNT_SUCCESS);
export const updateAccountAction = createAction(ACTIONS.UPDATE_ACCOUNT);
export const updateAccountSuccess = createAction(ACTIONS.UPDATE_ACCOUNT_SUCCESS);
export const updateAccountError = createAction(ACTIONS.UPDATE_ACCOUNT_ERROR);
export const applyChangePassword = createAction(ACTIONS.CHANGE_PASSWORD);
export const applyChangePasswordSuccess = createAction(ACTIONS.CHANGE_PASSWORD_SUCCESS);
export const applyChangePasswordError = createAction(ACTIONS.CHANGE_PASSWORD_ERROR);
export const setAvatarUrl = createAction(ACTIONS.SET_AVATAR_URL);
export const setAvatarUrlError = createAction(ACTIONS.SET_AVATAR_URL_ERROR);
export const signInWithGoogleAction = createAction(ACTIONS.SIGN_IN_WITH_GOOGLE);
export const signInWithAppleAction = createAction(ACTIONS.SIGN_IN_WITH_APPLE);
export const signInWithFacebookAction = createAction(ACTIONS.SIGN_IN_WITH_FACEBOOK);
export const resendActivation = createAction(ACTIONS.RESEND_ACTIVATION);
export const resendActivationError = createAction(ACTIONS.RESEND_ACTIVATION_ERROR);
export const resetAuth = createAction(ACTIONS.RESET_AUTH);
export const startPush = createAction(ACTIONS.START_PUSH);
export const stopPush = createAction(ACTIONS.STOP_PUSH);
export const stopPushApp = createAction(ACTIONS.STOP_APP_PUSH);
export const unauthorizeAction = createAction(ACTIONS.UNAUTHORIZE);
export const authorizeAction = createAction(ACTIONS.AUTHORIZE);
export const bootstrapAppAction = createAction(ACTIONS.BOOTSTRAP_APP);
export const refreshAppAction = createAction(ACTIONS.REFRESH_APP);
export const showDeletedUserMessage = createAction(ACTIONS.SHOW_DELETED_USER_MESSAGE);
export const showDeletedUserMessageSuccess = createAction(ACTIONS.SHOW_DELETED_USER_MESSAGE_SUCCESS);
export const setIsAfterRegistration = createAction(ACTIONS.SET_IS_AFTER_REGISTRATION);
export const setSettingsAppDistance = createAction(ACTIONS.SET_SETTINGS_APP_DISTANCE);
export const getProfileAction = createAction(ACTIONS.GET_PROFILE);
export const setDefaultPaymentMethodType = createAction(ACTIONS.SET_DEFAULT_PAYMENT_METHOD_TYPE);
export const setDefaultPaymentMethodTypeSuccess = createAction(ACTIONS.SET_DEFAULT_PAYMENT_METHOD_TYPE_SUCCESS);
export const setIsActiveUser = createAction(ACTIONS.SET_IS_ACTIVE_USER);
export const getUserInfo = createAction(ACTIONS.GET_USER_INFO);
export const setAddress = createAction(ACTIONS.SET_ADDRESS);

export type SaveTokenType = Action<string>;
export type SendEmailType = Action<{ email: string; fromCart: boolean }>;
export type SendRegistrationDataType = Action<IUserAuth>;
export type SendEmailSuccessType = Action<IUserResponse>;
export type SubmitSignInType = Action<ISignInData>;
export type UpdateAccountSuccessType = Action<IAccountData>;

interface IAccountData {
  email: string;
  firstName: string;
  lastName: string;
  imageID: string;
  language: string;
  phone_number: string;
}

export interface ISignInData {
  email: string;
  password: string;
  fromCart: boolean;
}

export interface IUserAuth {
  firstName: string;
  lastName: string;
  email: string;
  password?: string;
}

export interface IUserResponse {
  email: string;
  first_name: string;
  last_name: string;
  image_id: string;
  language: string;
  stripe_customer_id: string;
  image_url?: string;
  referral_url: string;
  default_payment_method_type: PaymentMethodType;
  phone_number?: string;
  vessel_holder_id: string;
  addresses: IAddress[];
}

export enum PaymentMethodType {
  NONE = 'NONE',
  CARD = 'CARD',
  APPLE_PAY = 'APPLE_PAY',
  GOOGLE_PAY = 'GOOGLE_PAY',
}

export interface IProfile extends IUserAuth {
  imageUrl: string;
  imageID: string;
  language: string;
  stripeId: string;
  default_payment_method_type: PaymentMethodType;
  vessel_holder_id: string;
}

export interface IUserUpdatePayload {}

export interface IAuthorization extends IProfile {
  authorized: boolean;
  success: boolean | null;
  error: Error | null;
  isAfterRegistration: boolean;
  distance: number | null;
  isActive: boolean;
  address: IAddress | null;
  referral_url: string;
  phone_number: string;
}

const defaultState: IAuthorization = {
  email: '',
  firstName: '',
  lastName: '',
  imageUrl: '',
  imageID: '',
  language: '',
  stripeId: '',
  referral_url: '',
  authorized: false,
  success: null,
  error: null,
  isAfterRegistration: false,
  distance: 25000,
  default_payment_method_type: PaymentMethodType.NONE,
  isActive: true,
  phone_number: '',
  vessel_holder_id: '',
  address: null,
};

const errorHandler = (state: IAuthorization, { payload: error }: Action<Error>) => {
  return { ...state, error, success: false };
};

export const authorizationReducer = handleActions<IAuthorization, any>(
  {
    [ACTIONS.SEND_EMAIL_SUCCESS]: (
      state: IAuthorization,
      {
        payload: {
          email,
          first_name,
          last_name,
          image_id,
          language,
          stripe_customer_id: stripeId,
          image_url: imageUrl = '',
          referral_url,
          default_payment_method_type,
          phone_number,
          vessel_holder_id,
        },
      }: SendEmailSuccessType,
    ): IAuthorization => ({
      ...state,
      email,
      firstName: first_name,
      lastName: last_name,
      imageID: image_id,
      language,
      stripeId,
      imageUrl,
      error: null,
      referral_url,
      default_payment_method_type,
      phone_number: phone_number?.length ? phone_number : '',
      vessel_holder_id,
      authorized: true,
    }),
    [ACTIONS.SEND_EMAIL_FAILURE]: errorHandler,
    [ACTIONS.UPDATE_ACCOUNT_SUCCESS]: (
      state: IAuthorization,
      { payload: { email, firstName, lastName, imageID, language, phone_number } }: UpdateAccountSuccessType,
    ): IAuthorization => ({
      ...state,
      email,
      firstName,
      lastName,
      imageID,
      language,
      phone_number,
    }),
    [ACTIONS.UPDATE_ACCOUNT]: (
      state: IAuthorization,
      { payload: { email, firstName, lastName, imageID, language, phone_number } }: UpdateAccountSuccessType,
    ): IAuthorization => ({
      ...state,
      email,
      firstName,
      lastName,
      imageID,
      language,
      phone_number,
    }),
    [ACTIONS.SET_AVATAR_URL]: (state: IAuthorization, { payload: imageUrl }: Action<string>): IAuthorization => ({
      ...state,
      imageUrl,
    }),
    [ACTIONS.RESET_AUTH]: (state: IAuthorization) => ({ ...state, ...defaultState, distance: state.distance }),
    [ACTIONS.SET_ACTIVE_LANGUAGE_SUCCESS]: (state: IAuthorization, { payload: language }: Action<string>) => ({
      ...state,
      language,
    }),
    [ACTIONS.AUTHORIZE]: (state: IAuthorization) => ({ ...state, authorized: true }),
    [ACTIONS.UNAUTHORIZE]: (state: IAuthorization) => ({ ...state, authorized: false }),
    [ACTIONS.SET_IS_AFTER_REGISTRATION]: (
      state: IAuthorization,
      { payload: isAfterRegistration }: Action<boolean>,
    ) => ({
      ...state,
      isAfterRegistration,
    }),
    [ACTIONS.GET_GUEST_TOKEN_ERROR]: errorHandler,
    [ACTIONS.SUBMIT_SIGNIN_ERROR]: errorHandler,
    [ACTIONS.RESEND_ACTIVATION_ERROR]: errorHandler,
    [ACTIONS.RESET_ERROR]: (state: IAuthorization) => ({ ...state, error: null, success: null }),
    [ACTIONS.CHANGE_PASSWORD_ERROR]: errorHandler,
    [ACTIONS.CHANGE_PASSWORD_SUCCESS]: (state: IAuthorization) => ({ ...state, error: null, success: true }),
    [ACTIONS.SHOW_DELETED_USER_MESSAGE_SUCCESS]: errorHandler,
    [ACTIONS.SET_SETTINGS_APP_DISTANCE]: (state: IAuthorization, { payload: distance }: Action<number>) => ({
      ...state,
      distance,
    }),
    [ACTIONS.SET_DEFAULT_PAYMENT_METHOD_TYPE]: (state: IAuthorization, { payload: default_payment_method_type }) => ({
      ...state,
      default_payment_method_type,
    }),
    [ACTIONS.SET_IS_ACTIVE_USER]: (state: IAuthorization, { payload: isActive }) => ({ ...state, isActive }),
    [ACTIONS.SET_ADDRESS]: (state, { payload: address }: Action<IAddress>) => ({ ...state, address }),
    [ACTIONS.RESET_ERROR]: state => ({ ...state, error: null }),
  },
  defaultState,
);
