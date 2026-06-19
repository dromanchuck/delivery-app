import { createSelector } from 'reselect';

import { IState } from '../types';
import { IMessages } from '../reducers/MessagesReducer';

export const selectMessages = createSelector(
  ({ messages }: IState) => messages,
  ({ messages }: IMessages) => ({ messages, isLoading: messages === null }),
);

export const hasUnreadMessagesSelector = createSelector(
  ({ messages, auth }: IState) => ({ messages, auth }),
  ({ messages: { messages }, auth: { email } }) => {
    return Boolean(email) ? Boolean(messages.find(({ viewed }) => !viewed)) : false;
  },
);
