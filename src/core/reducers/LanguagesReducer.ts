import { createAction, handleActions, Action } from 'redux-actions';

import { ACTIONS } from '../constants';
import { SupportedLocales } from 'core/types';

export const applySettingsAction = createAction(ACTIONS.APPLY_SETTINGS);
export const applySettingsActionError = createAction(ACTIONS.APPLY_SETTINGS_ERROR);
export const setSelectedLanguage = createAction(ACTIONS.SET_SELECTED_LANGUAGE);
export const changeLanguage = createAction(ACTIONS.CHANGE_LANGUAGE);
export const changeLanguageError = createAction(ACTIONS.CHANGE_LANGUAGE_ERROR);
export const changeLanguageSuccess = createAction(ACTIONS.CHANGE_LANGUAGE_SUCCESS);

export interface ILanguage {
  title: string;
  translationKey: string;
  locale: SupportedLocales | null;
  isActive: boolean;
}
export interface ILanguages {
  languages: ILanguage[];
  selectedLanguage: string;
  error: Error | null;
}

const defaultState: ILanguages = {
  languages: [
    {
      title: 'Set automatically',
      translationKey: 'Set automatically',
      locale: null,
      isActive: true,
    },
    {
      title: 'English',
      translationKey: 'English',
      locale: 'en',
      isActive: false,
    },
    {
      title: 'Deutsch',
      translationKey: 'German',
      locale: 'de',
      isActive: false,
    },
  ],
  selectedLanguage: '',
  error: null,
};

export const languagesReducer = handleActions<ILanguages, any>(
  {
    [ACTIONS.SET_SELECTED_LANGUAGE]: (state: ILanguages, { payload: selectedLanguage }: Action<string>): ILanguages => {
      const languages = state.languages.map(lng => ({ ...lng, isActive: selectedLanguage === lng.translationKey }));
      return {
        ...state,
        languages,
      };
    },
    [ACTIONS.CHANGE_LANGUAGE_ERROR]: (state: ILanguages, { payload: error }: Action<Error>) => {
      return { ...state, error };
    },
    [ACTIONS.CHANGE_LANGUAGE_SUCCESS]: (state: ILanguages) => {
      return { ...state, error: null };
    },
  },
  defaultState,
);
