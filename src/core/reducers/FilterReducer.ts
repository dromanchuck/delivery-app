import { createAction, handleActions, Action } from 'redux-actions';

import { IRating, ReceiveType } from 'core/types';
import { ACTIONS } from '../constants';

export const filterApplyAction = createAction(ACTIONS.APPLY_FILTERS);
export const applyFiltersError = createAction(ACTIONS.APPLY_FILTERS_ERROR);
export const saveFiltersToRedux = createAction(ACTIONS.SAVE_FILTERS);
export const setUserIncompatible = createAction(ACTIONS.SET_USER_INCOMPATIBLE);
export const changeSort = createAction(ACTIONS.CHANGE_SORT);

export type ApplyFiltersType = Action<IFilters>;
export type ProviderFiltersType = Action<IFilters>;

export interface IFilters {
  userPreparation: IPreparation;
  userRating: IRating;
  userSort: ISort;
  userIncompatible: boolean;
  error: Error | null;
  userIsProvidersClosed: boolean;
  reusableDishesOnly: boolean;
  receiveTypes: IFilterReceiveTypes;
}

export interface IFiltersState extends IFilters {
  modalIsVisible: boolean;
}

export interface IFilterReceiveTypes {
  [ReceiveType.pickUp]: boolean;
  [ReceiveType.delivery]: boolean;
  [ReceiveType.dineIn]: boolean;
}

export interface IPreparation {
  all: boolean;
  ['00:05']: boolean;
  ['00:15']: boolean;
  ['00:30']: boolean;
}

export interface IFilterRating {
  all: boolean;
  ['3']: boolean;
  ['4']: boolean;
  ['5']: boolean;
}

export interface ISort {
  rating: boolean;
  time: boolean;
  distance: boolean;
}

const defaultState: IFiltersState = {
  userPreparation: {
    all: true,
    ['00:05']: false,
    ['00:15']: false,
    ['00:30']: false,
  },
  userRating: {
    all: true,
    ['3']: false,
    ['4']: false,
    ['5']: false,
  },
  userSort: {
    rating: false,
    time: false,
    distance: true,
  },
  userIncompatible: false,
  modalIsVisible: false,
  error: null,
  userIsProvidersClosed: false,
  reusableDishesOnly: false,
  receiveTypes: {
    [ReceiveType.pickUp]: true,
    [ReceiveType.delivery]: true,
    [ReceiveType.dineIn]: true,
  },
};

export const filterReducer = handleActions<IFiltersState, any>(
  {
    [ACTIONS.SAVE_FILTERS]: (
      state: IFiltersState,
      {
        payload: {
          userPreparation,
          userRating,
          userSort,
          userIncompatible,
          userIsProvidersClosed,
          receiveTypes,
          reusableDishesOnly,
        },
      }: ApplyFiltersType,
    ) => {
      return {
        ...state,
        userPreparation,
        userIncompatible,
        userSort,
        userRating,
        error: null,
        userIsProvidersClosed,
        receiveTypes,
        reusableDishesOnly,
      };
    },
    [ACTIONS.APPLY_FILTERS_ERROR]: (state: IFiltersState, { payload: error }: Action<Error>) => {
      return { ...state, error };
    },
    [ACTIONS.SET_USER_INCOMPATIBLE]: (state: IFiltersState, { payload: userIncompatible }) => {
      return { ...state, userIncompatible };
    },
    [ACTIONS.CHANGE_SORT]: (state: IFiltersState, { payload: userIncompatible }) => {
      return { ...state, userIncompatible };
    },
    [ACTIONS.CHANGE_SORT]: (state: IFiltersState, { payload: userSort }) => {
      return { ...state, userSort };
    },
  },
  defaultState,
);
