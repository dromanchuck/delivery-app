import { createAction, handleActions, Action } from 'redux-actions';

import { ACTIONS } from '../constants';

export const getUserPreferences = createAction(ACTIONS.GET_USER_PREFERENCES);
export const getUserPreferencesSuccess = createAction(ACTIONS.GET_USER_PREFERENCES_SUCCESS);
export const getUserPreferencesError = createAction(ACTIONS.GET_USER_PREFERENCES_ERROR);
export const saveHabitsAction = createAction(ACTIONS.SAVE_HABITS);
export const applyHabitsAction = createAction(ACTIONS.UPDATE_HABITS);
export const applyHabitsSuccess = createAction(ACTIONS.UPDATE_HABITS_SUCCESS);
export const applyHabitsError = createAction(ACTIONS.UPDATE_HABITS_ERROR);
export const changeAvatarAction = createAction(ACTIONS.CHANGE_AVATAR);
export const getStatistics = createAction(ACTIONS.GET_STATISTICS);
export const setStatistics = createAction(ACTIONS.SET_STATISTICS);

export interface IUpdateHabit {
  custom_field_id: number;
  value: boolean;
}

export interface IStatistics {
  ratings_count: number;
  recommendations: number;
  reduced_waste: number;
  tips: number;
}

export type UpdateUserHabitPayload = Action<IUpdateHabit>;

export interface IUserHabit {
  id: number;
  custom_field_name: string;
  description: string;
  icon_url: string;
  value: boolean;
  name?: string;
  statistics: IStatistics;
}

export interface IUser {
  userHabits: IUserHabit[];
  statistics: IStatistics | null;
}

const defaultState: IUser = {
  userHabits: [],
  statistics: null,
};

export const userReducer = handleActions<IUser, any>(
  {
    [ACTIONS.GET_USER_PREFERENCES_SUCCESS]: (state: IUser, { payload }: { payload: IUserHabit[] }): IUser => ({
      ...state,
      userHabits: payload,
    }),
    [ACTIONS.SAVE_HABITS]: (state: IUser, { payload }: { payload: IUserHabit }): IUser => {
      const { userHabits } = state;

      return {
        ...state,
        userHabits: userHabits.map(habit => ({
          ...habit,
          value: payload.id === habit.id ? !habit.value : habit.value,
        })),
      };
    },
    [ACTIONS.SET_STATISTICS]: (state: IUser, { payload: statistics }: Action<IStatistics>): IUser => ({
      ...state,
      statistics,
    }),
  },
  defaultState,
);
