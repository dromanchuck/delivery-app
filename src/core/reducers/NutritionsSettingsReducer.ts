import { ActionType, createReducer, createAction } from 'typesafe-actions';
import { ACTIONS } from '../constants';

export const getNutritionsSettingsRequest = createAction(ACTIONS.GET_NUTRITIONS_SETTINGS_REQUEST)();
export const getNutritionsSettingsSuccess = createAction(ACTIONS.GET_NUTRITIONS_SETTINGS_SUCCESS)<{
  nutritions: INutrition[];
  calories: ICalories;
}>();
export const getNutritionsSettingsFailure = createAction(ACTIONS.GET_NUTRITIONS_SETTINGS_FAILURE)<Error>();

export const updateNutritionRequest = createAction(ACTIONS.UPDATE_NUTRITION_REQUEST)<IUpdateNutrition>();
export const updateNutritionSuccess = createAction(ACTIONS.UPDATE_NUTRITION_SUCCESS)<IUpdateNutrition>();
export const updateNutritionFailure = createAction(ACTIONS.UPDATE_NUTRITION_FAILURE)<Error>();

export const updateCaloriesRequest = createAction(ACTIONS.UPDATE_CALORIES_REQUEST)<IUpdateCalories>();
export const updateCaloriesSuccess = createAction(ACTIONS.UPDATE_CALORIES_SUCCESS)<IUpdateCalories>();
export const updateCaloriesFailure = createAction(ACTIONS.UPDATE_CALORIES_FAILURE)<Error>();

export const resetNutritionRequest = createAction(ACTIONS.RESET_NUTRITION_REQUEST)<number>();
export const resetNutritionSuccess = createAction(ACTIONS.RESET_NUTRITION_SUCCESS)<number>();
export const resetNutritionFailure = createAction(ACTIONS.RESET_NUTRITION_FAILURE)<Error>();

export const resetCaloriesRequest = createAction(ACTIONS.RESET_CALORIES_REQUEST)();
export const resetCaloriesSuccess = createAction(ACTIONS.RESET_CALORIES_SUCCESS)();
export const resetCaloriesFailure = createAction(ACTIONS.RESET_CALORIES_FAILURE)<Error>();

export const resetNutritionsSettingsRequest = createAction(ACTIONS.RESET_NUTRITIONS_SETTINGS_REQUEST)();
export const resetNutritionsSettingsSuccess = createAction(ACTIONS.RESET_NUTRITIONS_SETTINGS_SUCCESS)();
export const resetNutritionsSettingsFailure = createAction(ACTIONS.RESET_NUTRITIONS_SETTINGS_FAILURE)<Error>();

export interface INutrition {
  daily_rate?: number;
  description?: string;
  icon_url?: string;
  id: number;
  name: string;
  order: number;
  type: 'NUTRITION';
  value?: number;
  custom_fields?: Array<{
    daily_rate?: number;
    description?: string;
    icon_url?: string;
    id: number;
    name: string;
    order: number;
    type: 'NUTRITION';
    value?: number;
  }>;
}

export interface IUpdateNutrition {
  custom_field_id: number;
  value: number;
}
export interface IUpdateCalories {
  daily_rate: number;
}
export interface ICalories {
  value?: number;
}

export interface INutritionsSettingState {
  nutritions: INutrition[] | null;
  calories: ICalories | null;
}

export const defaultState: INutritionsSettingState = {
  nutritions: null,
  calories: null,
};

export const actions = {
  getNutritionsSettingsSuccess,
  updateNutritionSuccess,
  updateCaloriesSuccess,
  resetNutritionSuccess,
  resetCaloriesSuccess,
  resetNutritionsSettingsSuccess,
};

function updateNutritonById(nutritions: INutrition[], newData: Partial<INutrition>, id: number) {
  return nutritions.map((nutrition) => {
    if (nutrition.id === id) {
      return {
        ...nutrition,
        ...newData,
      };
    }

    if (nutrition.custom_fields) {
      return {
        ...nutrition,
        custom_fields: nutrition.custom_fields.map((nestedNutrition) => {
          if (nestedNutrition.id === id) {
            return {
              ...nestedNutrition,
              ...newData,
            };
          }

          return nestedNutrition;
        }),
      };
    }

    return nutrition;
  });
}

export const nutritionsSettingsReducer = createReducer<INutritionsSettingState, ActionType<typeof actions>>(
  defaultState,
)
  .handleAction(getNutritionsSettingsSuccess, (state, { payload }) => ({
    ...state,
    ...payload,
  }))
  .handleAction(updateNutritionSuccess, (state, { payload }) => {
    if (!state.nutritions) {
      return state;
    }

    return {
      ...state,
      nutritions: updateNutritonById(state.nutritions, { value: payload.value }, payload.custom_field_id),
    };
  })
  .handleAction(updateCaloriesSuccess, (state, { payload }) => {
    if (!state.calories) {
      return state;
    }

    return {
      ...state,
      calories: {
        value: payload.daily_rate,
      },
    };
  })

  .handleAction(resetNutritionSuccess, (state, { payload }) => {
    if (!state.nutritions) {
      return state;
    }

    return {
      ...state,
      nutritions: updateNutritonById(state.nutritions, { value: undefined }, payload),
    };
  })

  .handleAction(resetNutritionsSettingsSuccess, (state) => {
    if (!state.nutritions) {
      return defaultState;
    }

    return {
      ...state,
      calories: { value: undefined },
      nutritions: state.nutritions.map((nutrition) => {
        let newNutrition = {
          ...nutrition,
          value: undefined,
        };

        if (newNutrition.custom_fields) {
          newNutrition = {
            ...newNutrition,
            custom_fields: newNutrition.custom_fields.map((nestedNutrition) => ({
              ...nestedNutrition,
              value: undefined,
            })),
          };
        }
        return newNutrition;
      }),
    };
  })
  .handleAction(resetCaloriesSuccess, (state) => ({
    ...state,
    calories: { value: undefined },
  }));
