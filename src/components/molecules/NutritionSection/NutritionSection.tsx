import { View, Text, TouchableOpacity } from 'react-native';
import React, { memo, useMemo } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';

import { getFontFamily } from 'services/FontService';
import { NutritionItem } from '../NutritionItem';
import { Icon, EIconsNames, ListItem } from 'atoms';
import { INutrition } from 'core/reducers';
import { IGetNutritionDayPortionFunc, IGetCaloriesDayPortionFunc } from 'selectors';
import { COLORS } from 'core/constants';

interface IProps {
  nutrition: INutrition[];
  servingSize: number | undefined;
  servingSizeUnit: string | undefined;
  calories: number | undefined;
  onSettingsPress: () => void;
  getNutritionDayPortion: IGetNutritionDayPortionFunc;
  getCaloriesDayPortion: IGetCaloriesDayPortionFunc;
}

export const NutritionSection = memo(
  ({ nutrition, servingSize, calories, onSettingsPress, getNutritionDayPortion, getCaloriesDayPortion }: IProps) => {
    const { t } = useTranslation('productDetailes');

    const nutrtionWithPortion = useMemo(() => {
      return nutrition?.map(item => {
        return {
          ...item,
          portion: getNutritionDayPortion(item.name, item.value || item.daily_rate || 0),
          ...(item.custom_fields
            ? {
                custom_fields: item.custom_fields.map(nestedItem => ({
                  ...nestedItem,
                  portion: getNutritionDayPortion(nestedItem.name, nestedItem.value || nestedItem.daily_rate || 0),
                })),
              }
            : {}),
        };
      });
    }, [getNutritionDayPortion, nutrition]);

    const caloriesWithPortion = useMemo(() => {
      if (!calories) {
        return null;
      }
      return {
        value: calories,
        portion: getCaloriesDayPortion(calories),
      };
    }, [calories, getCaloriesDayPortion]);

    const getServingSizeInfo = (servingSize: number | undefined) => {
      if (!servingSize) {
        return '100 g/ml';
      }

      return `${servingSize} g/ml`;
    };

    return nutrition?.length || calories ? (
      <>
        <Container>
          <Title>{t('Nutrition')}</Title>
          {calories ? (
            <StyledListItem
              leftElement={<Icon name={EIconsNames.servingSize} width={40} height={40} />}
              isSingle
              title={t('Serving size')}
              subtitle={getServingSizeInfo(servingSize)}
            />
          ) : null}
          {caloriesWithPortion ? (
            <StyledNutritionItem
              isSingle
              portion={caloriesWithPortion.portion}
              title={t('Calories')}
              subtitle={`${caloriesWithPortion.value} ${'KCal'}`}
            />
          ) : null}
          {nutrtionWithPortion?.map(({ name, value, custom_fields, portion }, index, items) => {
            const isFirst = index === 0;
            const isLast = index === items.length - 1;

            return (
              <NutritionItem
                isFirst={isFirst}
                isLast={isLast}
                divider={!isLast}
                subtitle={value + t('g')}
                title={name}
                getNutritionDayPortion={getNutritionDayPortion}
                portion={portion}
                subItems={custom_fields}
                key={index}
              />
            );
          })}
          <HelperTextContainer>
            <HelperText>{t('The % Daily Value is based on your ')}</HelperText>
            <TouchableOpacity onPress={onSettingsPress} activeOpacity={0.8}>
              <HelperTextPressable>{t('personal settings')}.</HelperTextPressable>
            </TouchableOpacity>
          </HelperTextContainer>
        </Container>
        <Line />
      </>
    ) : (
      <></>
    );
  },
);

const Container = styled(View)`
  padding: 0 15px;
`;

const Title = styled(Text)`
  color: ${COLORS.charcoal};
  font-size: 20px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  margin-bottom: 24px;
  padding-top: 30px;
  font-size: 24px;
  line-height: 36px;
`;

const StyledNutritionItem = styled(NutritionItem)`
  margin-bottom: 25px;
`;
const StyledListItem = styled(ListItem)`
  margin-bottom: 25px;
`;

const HelperText = styled(Text)`
  color: ${COLORS.charcoalLight};
  font-size: 14px;
  line-height: 20px;
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  padding-bottom: 14px;
`;

const HelperTextPressable = styled(HelperText)`
  color: ${COLORS.green};
`;

const HelperTextContainer = styled(View)`
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  flex-wrap: wrap;
  margin-top: 16;
`;

const Line = styled(View)`
  height: 8px;
  width: 100%;
  background: ${COLORS.lightGray};
  border-top-width: 1;
  border-bottom-width: 1;
  border-color: ${COLORS.divider};
`;
