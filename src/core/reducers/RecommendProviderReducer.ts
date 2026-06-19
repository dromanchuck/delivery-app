import { createAction, handleActions, Action } from 'redux-actions';

import { ACTIONS } from '../constants';
import { ITermsAndPolicies } from '.';

export const setRecommendProviderFormAction = createAction(ACTIONS.SET_RECOMMEND_PROVIDER_FORM);
export const createRecommendationProviderAction = createAction(ACTIONS.CREATE_RECOMMENDATION_PROVIDER);
export const createRecommendationProviderError = createAction(ACTIONS.CREATE_RECOMMENDATION_PROVIDER_ERROR);
export const setRecommendProviderStateForm = createAction(ACTIONS.SET_RECOMMEND_PROVIDER_STATE_FORM);
export const getConditionsParticipation = createAction(ACTIONS.GET_CONDITIONS_PARTICIPATION);
export const setConditionsParticipation = createAction(ACTIONS.SET_CONDITIONS_PARTICIPATION);
export const setRecommendation = createAction(ACTIONS.SET_RECOMMENDATION);
export const createRecommendationProviderId = createAction(ACTIONS.CREATE_RECOMMENDATION_PROVIDER_ID);
export const setPotentialShopId = createAction(ACTIONS.SET_POTENTIAL_SHOP_ID);

export interface IRecommendation {
  id: number;
  user_promo_id: number;
  name: string;
  country: string;
  city: string;
  street: string;
  zip_code: string;
  reward_amount: number;
  status: string;
  referral_link: string;
  created_by: number;
  valid_to: string;
  created_on: string;
  updated_on: string;
}

export interface IProviderInfo {
  name: string;
  email: string;
}

export interface ILocationForm {
  street: string;
  zip_code: string;
  city: string;
  country: string;
}

export interface IAdditionalForm {
  additional_text: string;
  anonymously?: boolean;
  provide_email?: boolean;
}

export interface IRecommendProvider {
  form: IRecommendProviderForm | null;
  code: string;
  success: boolean;
  error: Error | null;
  loading: boolean;
  conditionsParticipation: ITermsAndPolicies | null;
  recommendation: IRecommendation | null;
  potentialShopId: number | null;
}

const defaultState: IRecommendProvider = {
  form: null,
  code: '',
  success: false,
  error: null,
  loading: false,
  conditionsParticipation: null,
  recommendation: null,
  potentialShopId: null,
};

export type IRecommendProviderForm = ILocationForm & IProviderInfo & IAdditionalForm;

export const recommendProviderReducer = handleActions<IRecommendProvider, any>(
  {
    [ACTIONS.SET_RECOMMEND_PROVIDER_CODE]: (
      state: IRecommendProvider,
      { payload: code }: Action<string>,
    ): IRecommendProvider => ({
      ...state,
      code,
    }),
    [ACTIONS.SET_RECOMMEND_PROVIDER_FORM]: (state: IRecommendProvider, { payload }): IRecommendProvider => ({
      ...state,
      form: state.form && payload ? { ...state.form, ...payload } : payload,
      error: null,
    }),
    [ACTIONS.SET_RECOMMEND_PROVIDER_STATE_FORM]: (
      state: IRecommendProvider,
      { payload: { loading, error, success } },
    ): IRecommendProvider => ({
      ...state,
      loading,
      error,
      success,
    }),
    [ACTIONS.SET_CONDITIONS_PARTICIPATION]: (
      state: IRecommendProvider,
      { payload: conditionsParticipation },
    ): IRecommendProvider => ({
      ...state,
      conditionsParticipation,
    }),
    [ACTIONS.SET_RECOMMENDATION]: (state: IRecommendProvider, { payload: recommendation }): IRecommendProvider => ({
      ...state,
      recommendation,
    }),
    [ACTIONS.SET_POTENTIAL_SHOP_ID]: (state: IRecommendProvider, { payload: potentialShopId }): IRecommendProvider => ({
      ...state,
      potentialShopId,
    }),
    [ACTIONS.CREATE_RECOMMENDATION_PROVIDER_ERROR]: (
      state: IRecommendProvider,
      { payload: error },
    ): IRecommendProvider => ({
      ...state,
      error,
    }),
  },
  defaultState,
);
