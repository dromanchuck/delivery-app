import React, { memo } from 'react';
import { View } from 'react-native';
import styled from 'styled-components';

import { NutritionBar } from 'molecules';
import { NutritionAndAdditives } from '../NutritionAndAdditives';
import { IGetNutritionDayPortionFunc, IGetCaloriesDayPortionFunc } from 'selectors';
import { COLORS } from 'core/constants';
interface IProps {
  customFields: any; // @TODO
  phone: string;
  getNutritionDayPortion: IGetNutritionDayPortionFunc;
  getCaloriesDayPortion: IGetCaloriesDayPortionFunc;
  onSettingsPress: () => void;
}

export const CustomFields = memo(
  ({ customFields, phone, getNutritionDayPortion, getCaloriesDayPortion, onSettingsPress }: IProps) => {
    const { ingredients, nutrition, additives, serving_size, serving_size_unit, calories } = customFields;

    return (
      <NutritionContainer>
        {Boolean(ingredients && ingredients.length) && (
          <>
            <NutritionBar ingredients={ingredients} phone={phone} />
            <Line />
          </>
        )}
        <NutritionAndAdditives
          nutrition={nutrition}
          additives={additives}
          servingSize={serving_size}
          servingSizeUnit={serving_size_unit}
          calories={calories}
          getNutritionDayPortion={getNutritionDayPortion}
          getCaloriesDayPortion={getCaloriesDayPortion}
          onSettingsPress={onSettingsPress}
        />
      </NutritionContainer>
    );
  },
);

const NutritionContainer = styled(View)`
  background-color: ${COLORS.eggWhite};
  padding: 0 0 0 0;
`;

const Line = styled(View)`
  height: 8px;
  width: 100%;
  background: ${COLORS.lightGray};
  border-top-width: 1;
  border-bottom-width: 1;
  border-color: ${COLORS.divider};
`;
