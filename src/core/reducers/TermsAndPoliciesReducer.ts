import { createAction, handleActions, Action } from 'redux-actions';

import { ACTIONS } from '../constants';
import { IStateRequestStatus } from 'core/types';

export const getTermsAndPoliciesAction = createAction(ACTIONS.GET_TERMS_AND_POLICIES);
export const getTermsAndPoliciesSuccess = createAction(ACTIONS.GET_TERMS_AND_POLICIES_SUCCESS);
export const getTermsAndPoliciesFailure = createAction(ACTIONS.GET_TERMS_AND_POLICIES_FAILURE);
export const resetTermsAndPoliciesAction = createAction(ACTIONS.RESET_TERMS_AND_POLICIES);

export interface ITermsAndPolicies extends IStateRequestStatus {
  content: string;
  type: string;
  valid_from: string;
}

const defaultState: ITermsAndPolicies = {
  content: '',
  type: '',
  valid_from: '',
  success: null,
  error: null,
  loading: false,
};

export const termsAndPoliciesReducer = handleActions<ITermsAndPolicies, any>(
  {
    [ACTIONS.GET_TERMS_AND_POLICIES_SUCCESS]: (state: ITermsAndPolicies, { payload }: any) => {
      return {
        ...state,
        ...payload,
        success: true,
        error: null,
      };
    },
    [ACTIONS.GET_TERMS_AND_POLICIES_FAILURE]: (state: ITermsAndPolicies, { payload: error }: Action<Error>) => ({
      ...state,
      error,
      success: false,
    }),
    [ACTIONS.RESET_TERMS_AND_POLICIES]: (state: ITermsAndPolicies) => ({
      ...state,
      content: '',
    }),
  },
  defaultState,
);
