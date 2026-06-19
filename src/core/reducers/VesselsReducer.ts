import { handleActions, createAction, Action } from 'redux-actions';

import { ACTIONS } from '../constants';

export interface IVessel {
  type_name: string;
  rented_on: string;
  expiring_on: string;
  icon_url: string;
  logo_url: string;
  rented_from?: string;
  indicator?: number;
  daysRemaining?: number;
  status: 'RENTED' | 'LOST';
  id: number;
  name: string;
}

export interface IVesselInfo {
  expiring_on: string;
  fill_counter: number;
  highlight: string;
  icon_url: string;
  id: number;
  logo_url: string;
  material: string;
  rented_from: string;
  rented_on: string;
  status: string;
  type_name: string;
  waste_reduced: number;
  weight: number;
  description: string;
  indicator: number;
  daysRemaining: number;
  name: string;
}

export interface IVessels {
  vessels: IVessel[];
  isLoading: boolean;
  isRefreshing: boolean;
  error: Error | null;
  currentVessel: IVesselInfo | null;
}

const defaultState: IVessels = {
  isLoading: false,
  isRefreshing: false,
  vessels: [],
  error: null,
  currentVessel: null,
};

export const setVessels = createAction(ACTIONS.SET_VESSELS);
export const getVessels = createAction(ACTIONS.GET_VESSELS);
export const getCurrentVessel = createAction(ACTIONS.GET_CURRENT_VESSEL);
export const setCurrentVessel = createAction(ACTIONS.SET_CURRENT_VESSEL);

export const vesselsReducer = handleActions<IVessels, any>(
  {
    [ACTIONS.SET_VESSELS]: (state: IVessels, { payload: vessels }) => ({
      ...state,
      isLoading: false,
      isRefreshing: false,
      vessels,
      error: null,
    }),
    [ACTIONS.GET_VESSELS]: (state: IVessels, { payload: isRefreshing = false }) => ({
      ...state,
      isLoading: !isRefreshing,
      isRefreshing,
    }),
    [ACTIONS.SET_CURRENT_VESSEL]: (state: IVessels, { payload: currentVessel }: Action<IVesselInfo>) => ({
      ...state,
      currentVessel,
      isLoading: false,
    }),
    [ACTIONS.GET_CURRENT_VESSEL]: (state: IVessels) => ({ ...state, isLoading: true }),
  },
  defaultState,
);
