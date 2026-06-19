import { IState } from 'core/types';
import { INutrition, ICalories } from 'core/reducers';
import { createSelector } from 'reselect';
import { selectDefaultUserCalories } from './SettingsSelector';
import i18n from 'i18next';

export interface NutritionItem {
  value?: number;
  defaultValue: number;
  name: string;
  units: string;
  description: string;
  nestedItems?: NutritionItem[];
  id: number | string;
  iconUrl?: string;
}

export const selectNutritionsForSettings = createSelector<IState, INutrition[] | null, NutritionItem[] | null>(
  (state) => state.nutritionsSettings.nutritions,
  (nutritions) => {
    if (!nutritions) {
      return null;
    }
    return nutritions.reduce((acc, nutrition) => {
      if (typeof nutrition.daily_rate === 'number') {
        const nutritionItem = {
          value: nutrition.value,
          defaultValue: nutrition.daily_rate,
          name: nutrition.name,
          units: i18n.t('nutritionsSettings:g'),
          description: nutrition.description || '',
          id: nutrition.id,
          iconUrl: nutrition.icon_url,
          nestedItems: nutrition.custom_fields?.map((nestedNutrition) => {
            return {
              value: nestedNutrition.value,
              defaultValue: nestedNutrition.daily_rate || 0,
              name: nestedNutrition.name,
              units: i18n.t('nutritionsSettings:g'),
              description: nestedNutrition.description || '',
              id: nestedNutrition.id,
              iconUrl: nestedNutrition.icon_url,
            };
          }),
        };

        return [...acc, nutritionItem];
      }

      return acc;
    }, [] as NutritionItem[]);
  },
);

export const selectCaloriesForSettings = createSelector<IState, ICalories | null, number, NutritionItem | null>(
  (state) => state.nutritionsSettings.calories,
  selectDefaultUserCalories,
  (calories, defaultCalories) => {
    if (!calories) {
      return null;
    }

    return {
      value: calories.value,
      defaultValue: defaultCalories,
      name: i18n.t('nutritionsSettings:Calories'),
      units: i18n.t('nutritionsSettings:kCal'),
      description: i18n.t('nutritionsSettings:calories'),
      id: 'calories',
    };
  },
);

export const selectNutritionSettingsInitialState = createSelector<
  IState,
  NutritionItem | null,
  NutritionItem[] | null,
  { [key: string]: number }
>(selectCaloriesForSettings, selectNutritionsForSettings, (calories, nutritions) => {
  if (!calories && !nutritions) {
    return {};
  }

  let initialState: { [key: string]: number } = {};

  if (calories && calories.id) {
    initialState[calories.id] = calories.value || calories.defaultValue;
  }

  if (nutritions) {
    nutritions.forEach((nutrition) => {
      if (nutrition.id) {
        initialState[nutrition.id] = nutrition.value || nutrition.defaultValue;
      }
      if (nutrition.nestedItems) {
        nutrition.nestedItems.forEach((nestedItem) => {
          if (nestedItem.id) {
            initialState[nestedItem.id] = nestedItem.value || nestedItem.defaultValue;
          }
        });
      }
    }, {});
  }

  return initialState;
});

export type IGetNutritionDayPortionFunc = (name: string, value: number) => number;
export type IGetCaloriesDayPortionFunc = (value: number) => number;

export const selectGetNutritionDayPortion = createSelector<IState, INutrition[] | null, IGetNutritionDayPortionFunc>(
  (state) => state.nutritionsSettings.nutritions,
  (nutritions) => {
    return (name: string, value: number) => {
      if (!nutritions) {
        return 0;
      }
      let userNutrition: INutrition | undefined;
      nutritions.forEach((nutrition) => {
        if (!userNutrition) {
          if (nutrition.name === name) {
            userNutrition = nutrition;
          } else if (nutrition.custom_fields) {
            userNutrition = nutrition.custom_fields.find((nested) => nested.name === name);
          }
        }
      });

      const userNutritionValue = (userNutrition && (userNutrition.value || userNutrition.daily_rate)) || 0;

      return userNutritionValue ? Math.round((value / userNutritionValue) * 100) : 0;
    };
  },
);

export const selectGetCaloriesDayPortion = createSelector<IState, ICalories | null, number, IGetCaloriesDayPortionFunc>(
  (state) => state.nutritionsSettings.calories,
  selectDefaultUserCalories,
  (userCalories, defaultCalories) => {
    return (value: number) => {
      return Math.round((value / (userCalories?.value || defaultCalories)) * 100);
    };
  },
);
