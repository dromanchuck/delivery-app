import { createAction, handleActions, Action } from 'redux-actions';

import { ACTIONS } from '../constants';
import 'moment-timezone';

export const getUserMessagesAction = createAction(ACTIONS.GET_USER_MESSAGES);
export const getUserMessagesSuccess = createAction(ACTIONS.GET_USER_MESSAGES_SUCCESS);
export const getUserMessagesError = createAction(ACTIONS.GET_USER_MESSAGES_ERROR);
export const deleteMessage = createAction(ACTIONS.DELETE_MESSAGE);
export const deleteMessageError = createAction(ACTIONS.DELETE_MESSAGE_ERROR);
export const viewMessage = createAction(ACTIONS.VIEW_MESSAGE);

export interface IMessageResponse {
  createdOn: string;
  id: number;
  message: string;
  type: string;
  topic?: string;
  viewed: boolean;
}

export interface IMessage extends IMessageResponse {
  date: string;
}

export interface IMessages {
  messages: IMessage[];
  error: Error | null;
}

const defaultState: IMessages = {
  messages: [],
  error: null,
};

const errorHandler = (state: IMessages, { payload: error }: Action<Error>) => {
  return { ...state, error };
};

export const messagesReducer = handleActions<IMessages, any>(
  {
    [ACTIONS.GET_USER_MESSAGES_SUCCESS]: (state: IMessages, { payload: messages }: { payload: IMessage[] }) => ({
      ...state,
      messages,
      error: null,
    }),
    [ACTIONS.GET_USER_MESSAGES_ERROR]: errorHandler,
  },
  defaultState,
);
