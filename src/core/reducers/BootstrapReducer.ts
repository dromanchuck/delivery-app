import { handleActions, createAction, Action } from 'redux-actions';

import { ACTIONS } from '../constants';

export const bootstrap = createAction(ACTIONS.BOOTSTRAP_START);
export const bootstrapFinish = createAction(ACTIONS.BOOTSTRAP_FINISH);
export const setAfterInstallation = createAction(ACTIONS.SET_AFTER_INSTALLATION);

export interface IBootsrap {
  finished: boolean;
  isAfterInstallation: boolean;
}

const defaultState: IBootsrap = {
  finished: false,
  isAfterInstallation: false,
};

export const bootstrapReducer = handleActions<IBootsrap, any>(
  {
    [ACTIONS.BOOTSTRAP_FINISH]: (state: IBootsrap) => ({ ...state, finished: true }),
    [ACTIONS.BOOTSTRAP_START]: (state: IBootsrap) => ({ ...state, finished: false }),
    [ACTIONS.SET_AFTER_INSTALLATION]: (state: IBootsrap, { payload: isAfterInstallation }: Action<boolean>) => ({
      ...state,
      isAfterInstallation,
    }),
  },
  defaultState,
);
