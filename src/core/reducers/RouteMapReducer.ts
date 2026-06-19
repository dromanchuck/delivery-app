import { createAction, handleActions, Action } from 'redux-actions';

import { ACTIONS } from '../constants';
import { IProvider } from './ProvidersReducer';

export const saveProviderLocation = createAction(ACTIONS.SAVE_PROVIDER_LOCATION);

export interface IRouteMap {
  provider: IProvider | null;
}

const defaultState: IRouteMap = {
  provider: null,
};

export const routeMapReducer = handleActions<IRouteMap, any>(
  {
    [ACTIONS.SAVE_PROVIDER_LOCATION]: (state: IRouteMap, { payload: provider }: Action<IProvider>) => {
      return {
        ...state,
        provider,
      };
    },
  },
  defaultState,
);
