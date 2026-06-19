import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import { View, Text, StatusBar, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';

import { Icon, EIconsNames, SuspenseView } from 'atoms';
import { ScreenHeader } from 'molecules';
import { getFontFamily } from 'services/FontService';

import {
  getNutritionsSettingsRequest,
  updateNutritionRequest,
  updateCaloriesRequest,
  resetNutritionRequest,
  resetCaloriesRequest,
  resetNutritionsSettingsRequest,
} from 'core/reducers';

import {
  selectCaloriesForSettings,
  selectNutritionsForSettings,
  selectNutritionSettingsInitialState,
} from 'core/selectors';

import { useRequestLoading, useRequestError } from 'hooks';

const roundTo = require('round-to');

import { NutritionSettingsContainer } from './NutritionSettingsContainer';
import { COLORS } from 'core/constants';
import Animated from 'react-native-reanimated';
import { isIOS } from 'services/PlatformService';

export const NutritionSettings = ({ navigation }) => {
  const { t } = useTranslation('nutritionsSettings');
  const dispatch = useDispatch();

  const calories = useSelector(selectCaloriesForSettings);
  const nutritions = useSelector(selectNutritionsForSettings);
  const initialState = useSelector(selectNutritionSettingsInitialState);
  const resetAllListener = useRef<(() => void) | null>(null);
  const scrollY = useMemo(() => new Animated.Value(0), []);

  const loading = useRequestLoading(getNutritionsSettingsRequest);
  const onScroll = Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }]);

  const { error: updateNutritionError } = useRequestError(updateNutritionRequest);
  const { error: updateCaloriesError } = useRequestError(updateCaloriesRequest);

  const { error: resetNutritionError } = useRequestError(resetNutritionRequest);
  const { error: resetCaloriesError } = useRequestError(resetCaloriesRequest);
  const { error: resetAllError } = useRequestError(resetNutritionsSettingsRequest);

  useEffect(() => {
    dispatch(getNutritionsSettingsRequest());
  }, [dispatch]);

  const updateNutrition = useCallback(
    (value: number, id?: number) => {
      if (id) {
        dispatch(updateNutritionRequest({ value: roundTo(value, 0), custom_field_id: id }));
      }
    },
    [dispatch],
  );

  const updateCalories = useCallback(
    (value: number) => {
      dispatch(updateCaloriesRequest({ daily_rate: value }));
    },
    [dispatch],
  );

  const resetNutrition = useCallback(
    (id?: number) => {
      if (id) {
        dispatch(resetNutritionRequest(id));
      }
    },
    [dispatch],
  );

  const resetCalories = useCallback(() => {
    dispatch(resetCaloriesRequest());
  }, [dispatch]);

  const onResetPress = useCallback(
    (id: string | number) => {
      if (typeof id === 'string' && id === 'calories') {
        resetCalories();
      } else {
        resetNutrition(id);
      }
    },
    [resetCalories, resetNutrition],
  );

  const onValueUpdate = useCallback(
    (id, value) => {
      if (typeof id === 'string' && id === 'calories') {
        updateCalories(value);
      } else {
        updateNutrition(value, id);
      }
    },
    [updateCalories, updateNutrition],
  );

  const resetAll = useCallback(() => {
    if (resetAllListener.current) {
      resetAllListener.current();
    }

    dispatch(resetNutritionsSettingsRequest());
  }, [dispatch]);

  const addResetAllListener = useCallback(listener => {
    resetAllListener.current = listener;
  }, []);

  return (
    <>
      <StatusBar barStyle="light-content" />
      <>
        {isIOS ? (
          <Background>
            <TobBackground />
            <BottomBackground />
          </Background>
        ) : null}
        <ScreenHeader
          text={t('Nutrition settings')}
          onPress={navigation.goBack}
          scrollY={scrollY}
          rightButton={
            <TouchableOpacity activeOpacity={0.8} onPress={resetAll}>
              <ResetAllButtonText>{t('Reset all')}</ResetAllButtonText>
            </TouchableOpacity>
          }>
          <Icon name={EIconsNames.arrow} width={24} height={24} />
        </ScreenHeader>

        <SuspenseView loading={loading}>
          {nutritions && calories ? (
            <StyledScrollView
              contentContainerStyle={styles.listContentContainer}
              onScroll={onScroll}
              scrollEventThrottle={16}>
              <NutritionSettingsContainer
                nutritions={nutritions}
                calories={calories}
                initialState={initialState}
                onResetPress={onResetPress}
                onValueUpdate={onValueUpdate}
                needToReset={Boolean(
                  updateNutritionError ||
                    updateCaloriesError ||
                    resetNutritionError ||
                    resetCaloriesError ||
                    resetAllError,
                )}
                addResetAllListener={addResetAllListener}
              />
            </StyledScrollView>
          ) : null}
        </SuspenseView>
      </>
    </>
  );
};

const StyledScrollView = styled(Animated.ScrollView)`
  flex: 1;
`;

const ResetAllButtonText = styled(Text)`
  font-size: 18px;
  color: ${COLORS.tabascoDark};
  font-family: ${getFontFamily('AlegreyaSans')};
`;

const styles = {
  listContentContainer: {
    paddingBottom: 145,
  },
  item: {
    marginTop: 24,
  },
};

const TobBackground = styled(View)`
  background-color: ${COLORS.tabasco};
  flex: 0.64;
`;

const BottomBackground = styled(View)`
  background-color: ${COLORS.eggWhite};
  flex: 1;
`;

const Background = styled(View)`
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
`;
