import { handleActions, createAction, Action } from 'redux-actions';

import { IStateRequestStatus } from 'core/types';
import { ACTIONS } from '../constants';

export const sendComplaint = createAction(ACTIONS.SEND_COMPLAINT);
export const sendComplaintRequest = createAction(ACTIONS.SEND_COMPLAINT_REQUEST);
export const getComplaintSuccess = createAction(ACTIONS.GET_COMPLAINT_SUCCESS);
export const getComplaintError = createAction(ACTIONS.GET_COMPLAINT_ERROR);
export const getComplaint = createAction(ACTIONS.GET_COMPLAINT);
export const resetComplaint = createAction(ACTIONS.RESET_COMPLAINT);
export const deleteComplaint = createAction(ACTIONS.DELETE_COMPLAINT);
export const refreshComplaint = createAction(ACTIONS.REFRESH_COMPLAINT);

export interface IComplaint {
  complaintStatus?: ComplaintStatus;
  complaintText?: string;
  orderId?: number;
  id?: number;
  refundPercentage?: number;
  answer?: string;
}

export interface IComplaintState extends IComplaint, IStateRequestStatus {}

export enum ComplaintStatus {
  OPEN = 'OPEN',
  RESOLVED = 'RESOLVED',
}

const defaultState: IComplaintState = {
  success: null,
  error: null,
  loading: false,
};

export const complaintReducer = handleActions<IComplaintState, any>(
  {
    [ACTIONS.GET_COMPLAINT_SUCCESS]: (state: IComplaintState, { payload }: Action<IComplaint>) => ({
      ...state,
      ...payload,
      loading: false,
    }),
    [ACTIONS.GET_COMPLAINT_ERROR]: (_: IComplaint, { payload: error }: Action<Error>) => ({
      ...defaultState,
      error,
    }),
    [ACTIONS.RESET_COMPLAINT]: (_: IComplaint) => defaultState,
    [ACTIONS.SEND_COMPLAINT_REQUEST]: (state: IComplaintState) => ({ ...state, loading: true }),
  },
  defaultState,
);
