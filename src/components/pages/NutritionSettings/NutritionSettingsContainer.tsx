import React, { memo, useCallback, useState, useEffect } from 'react';

import { View, Text } from 'react-native';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';

import { NutritionSettingsItem, NutritionSettingsHeader } from 'molecules';
import { getFontFamily } from 'services/FontService';

import { NutritionItem } from 'core/selectors';
import { COLORS } from 'core/constants';
import { isIOS } from 'services/PlatformService';

interface IProps {
  nutritions: NutritionItem[];
  calories: NutritionItem;
  onResetPress: (id: number | string) => void;
  onValueUpdate: (id: number | string, nextValue: number) => void;
  initialState: { [key: string]: number };
  needToReset: boolean;
  addResetAllListener: (listener: () => void) => void;
}

export const NutritionSettingsContainer = memo(
  ({ nutritions, calories, onResetPress, onValueUpdate, initialState, addResetAllListener, needToReset }: IProps) => {
    const { t } = useTranslation('nutritionsSettings');

    const [state, setState] = useState(initialState);

    const changeItemState = useCallback((id, value) => {
      setState((prev) => ({ ...prev, [id]: value }));
    }, []);

    const resetStateToDefaultValues = useCallback(() => {
      const stateWithDefaultValues = nutritions.reduce((acc, nutrition) => {
        acc[nutrition.id] = nutrition.defaultValue;
        if (nutrition.nestedItems) {
          nutrition.nestedItems.forEach((nestedNutrition) => {
            acc[nestedNutrition.id] = nestedNutrition.defaultValue;
          });
        }
        return acc;
      }, {} as { [key: string]: number });

      setState({
        ...stateWithDefaultValues,
        [calories.id]: calories.defaultValue,
      });
    }, [calories.defaultValue, calories.id, nutritions]);

    useEffect(() => {
      addResetAllListener(resetStateToDefaultValues);
    }, [addResetAllListener, resetStateToDefaultValues]);

    const renderNutritions = () => {
      if (nutritions) {
        return nutritions.map((item, indexMain) => {
          const hasNestedFields = Boolean(item.nestedItems);
          const internalValue = state[item.id];
          return (
            <View key={item.id}>
              <NutritionSettingsItem
                style={styles.item}
                isSingle={!hasNestedFields}
                isFirst={hasNestedFields}
                divider={hasNestedFields}
                onResetPress={onResetPress}
                onValueUpdate={onValueUpdate}
                item={item}
                needToReset={needToReset}
                changeState={changeItemState}
                index={indexMain}
                internalValue={internalValue}
              />
              {item.nestedItems
                ? item.nestedItems.map((nestedItem, index, additionalItems) => {
                    const isLast = index === additionalItems.length - 1;
                    const nestedInternalValue = state[nestedItem.id];

                    return (
                      <View key={nestedItem.id}>
                        <NutritionSettingsItem
                          index={index}
                          isLast={isLast}
                          divider={!isLast}
                          onResetPress={onResetPress}
                          onValueUpdate={onValueUpdate}
                          item={nestedItem}
                          changeState={changeItemState}
                          internalValue={nestedInternalValue}
                          needToReset={needToReset}
                        />
                      </View>
                    );
                  })
                : null}
            </View>
          );
        });
      }
    };

    return (
      <>
        {nutritions?.length && calories ? (
          <NutritionSettingsHeader
            caloriesValue={state[calories.id]}
            state={state}
            nutritions={nutritions.slice(0, 3)}
          />
        ) : null}
        <Content>
          <Title>{t('Adjust your daily rate')}</Title>
          <Description>{t('description')}</Description>
          {calories ? (
            <NutritionSettingsItem
              style={styles.item}
              isSingle
              onResetPress={onResetPress}
              onValueUpdate={onValueUpdate}
              item={calories}
              internalValue={state[calories.id]}
              changeState={changeItemState}
              needToReset={needToReset}
            />
          ) : null}
          {renderNutritions()}
        </Content>
      </>
    );
  },
);

const Title = styled(Text)`
  font-size: 24px;
  line-height: 36px;
  color: ${COLORS.charcoal};
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  text-align: left;
  margin-top: 24px;
`;

const Description = styled(Text)`
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoal};
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  text-align: left;
  margin-top: 4px;
`;

const Content = styled(View)`
  padding: 0 16px;
  ${isIOS ? `background-color: ${COLORS.eggWhite};` : ``};
  flex: 1;
`;

const styles = {
  listContentContainer: {
    paddingBottom: 45,
  },
  item: {
    marginTop: 24,
  },
};
