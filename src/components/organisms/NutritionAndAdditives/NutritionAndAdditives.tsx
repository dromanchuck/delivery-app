import React, { memo } from 'react';

import { IGetNutritionDayPortionFunc, IGetCaloriesDayPortionFunc } from 'selectors';
import { NutritionSection, AdditivesSection } from 'molecules';
import { INutrition, IAdditives } from 'core/reducers';

interface IProps {
  nutrition: INutrition[];
  servingSize: number | undefined;
  servingSizeUnit: number | undefined;
  calories: number | undefined;
  getNutritionDayPortion: IGetNutritionDayPortionFunc;
  getCaloriesDayPortion: IGetCaloriesDayPortionFunc;
  additives: IAdditives[];
  onSettingsPress: () => void;
}
export const NutritionAndAdditives = memo(
  ({
    nutrition,
    servingSize,
    servingSizeUnit,
    calories,
    getNutritionDayPortion,
    getCaloriesDayPortion,
    additives,
    onSettingsPress,
  }: IProps) => {
    return (
      <>
        <NutritionSection
          onSettingsPress={onSettingsPress}
          onRequestNutrititonPress={() => {}}
          nutrition={nutrition}
          calories={calories}
          servingSize={servingSize}
          servingSizeUnit={servingSizeUnit}
          getNutritionDayPortion={getNutritionDayPortion}
          getCaloriesDayPortion={getCaloriesDayPortion}
        />
        <AdditivesSection additives={additives} />
      </>
    );
  },
);
