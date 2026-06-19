import { createAction } from 'redux-actions';

import { ACTIONS } from '../constants';

export const startPushAction = createAction(ACTIONS.START_PUSH);
export const tapMessage = createAction(ACTIONS.TAP_MESSAGE);
