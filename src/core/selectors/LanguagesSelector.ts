import { createSelector } from 'reselect';

import { IState } from '../types';

export const languagesSelector = createSelector(
  ({ languages }: IState) => languages,
  ({ languages }) => ({
    languages,
    activeLanguage: languages.find(({ isActive }) => isActive)?.title,
    activeLanguageLocale: languages.find(({ isActive }) => isActive)?.locale,
  }),
);
