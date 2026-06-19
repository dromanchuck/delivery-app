import React, { useState, useCallback, useMemo, useEffect } from 'react';
import styled from 'styled-components';
import { View, Text, StatusBar } from 'react-native';
import { Switch, ScrollView } from 'react-native-gesture-handler';
import { useTranslation } from 'react-i18next';

import { useNavigation } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import i18next from 'i18next';

import { Selector, Button, EIconsNames, TouchableOpacity, EButtonTheme, Icon } from 'atoms';
import { ScreenHeader } from 'molecules';
import { FilterSection } from 'molecules/FilterSection';
import { IPreparation, ISort, filterApplyAction } from 'core';
import { selectIsGuest, selectFilters, selectUserLocation } from 'selectors';

import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';
import { FilterToggle } from './FilterToggle';
import { ReceiveType } from 'core/types';

type FiltersData = IPreparation | ISort;

const setFilter = (setFunction: React.Dispatch<React.SetStateAction<any>>, defaultData: FiltersData) => (
  type: string,
) => () => setFunction({ ...defaultData, [type]: true });

const defaultPreparation = {
  all: false,
  ['00:05']: false,
  ['00:15']: false,
  ['00:30']: false,
};

const defaultRating = {
  all: false,
  ['3']: false,
  ['4']: false,
  ['5']: false,
};

const defaultSort = {
  rating: false,
  time: false,
  distance: false,
};

const defaultResetReceiveTypes = {
  [ReceiveType.pickUp]: true,
  [ReceiveType.delivery]: true,
  [ReceiveType.dineIn]: true,
};

export const Filter = () => {
  const { t } = useTranslation('filters');
  const isGuest = useSelector(selectIsGuest);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const userCoordinates = useSelector(selectUserLocation);
  const hasAccessLocation = userCoordinates && userCoordinates?.latitude !== 0 && userCoordinates?.longitude !== 0;

  const {
    userIncompatible,
    userPreparation,
    userRating,
    userSort,
    userIsProvidersClosed,
    reusableDishesOnly: defaultReusableDishesOnly,
    receiveTypes: defaultReceiveTypes,
  } = useSelector(selectFilters);

  const [incompatible, setIncompatible] = useState(userIncompatible);

  const [preparation, setPreparation] = useState({
    ...userPreparation,
  });

  const [rating, setRating] = useState({
    ...userRating,
  });

  const [sort, setSort] = useState({
    ...userSort,
  });

  useEffect(() => {
    setSort(userSort);
  }, [userSort]);

  const [isProviderClosed, setIsProviderClosed] = useState(userIsProvidersClosed);
  const [receiveTypes, setReceiveTypes] = useState(defaultReceiveTypes);
  const [reusableDishesOnly, setReusableDishesOnly] = useState(defaultReusableDishesOnly);

  const onPressReset = () => {
    navigation.goBack();

    const userPreparation = { ...defaultPreparation, all: true };
    const userRating = { ...defaultRating, all: true };
    const userSort = { ...defaultSort, distance: hasAccessLocation, rating: !hasAccessLocation };

    const userIncompatible = false;
    const userIsProvidersClosed = false;
    const reusableDishOnly = false;

    setPreparation(userPreparation);
    setRating(userRating);
    setSort(userSort);
    setIncompatible(userIncompatible);
    setIsProviderClosed(userIsProvidersClosed);
    setReusableDishesOnly(reusableDishOnly);
    setReceiveTypes(defaultResetReceiveTypes);

    const filterData = {
      userPreparation,
      userRating,
      userSort,
      userIncompatible,
      userIsProvidersClosed,
      reusableDishesOnly: reusableDishOnly,
      receiveTypes: defaultResetReceiveTypes,
    };

    dispatch(filterApplyAction({ ...filterData }));
  };

  const onSelectIncompatible = useCallback(() => setIncompatible(!incompatible), [incompatible, setIncompatible]);

  const onSetIsProvidersClosed = useCallback(() => setIsProviderClosed(!isProviderClosed), [
    setIsProviderClosed,
    isProviderClosed,
  ]);

  const onSetReusableDishesOnly = useCallback(() => setReusableDishesOnly(!reusableDishesOnly), [
    reusableDishesOnly,
    setReusableDishesOnly,
  ]);

  const onPressApply = () => {
    const filterData = {
      userPreparation: { ...preparation },
      userRating: { ...rating },
      userSort: { ...sort },
      userIncompatible: incompatible,
      userIsProvidersClosed: isProviderClosed,
      reusableDishesOnly,
      receiveTypes,
    };

    dispatch(filterApplyAction({ ...filterData }));
    requestAnimationFrame(navigation.goBack);
  };

  const onSetPreparation = useMemo(() => setFilter(setPreparation, defaultPreparation), [
    setPreparation,
    defaultPreparation,
  ]);

  const onSetRating = useMemo(() => setFilter(setRating, defaultRating), [setRating, defaultRating]);
  const onSetSort = useMemo(() => setFilter(setSort, defaultSort), [setSort, defaultSort]);

  const onSetReceiveType = useCallback(
    (receiveType: ReceiveType) => () => {
      const values = Object.values(receiveTypes);
      const isOnlyOneSelected = values.reduce((countOfTrue, value) => (value ? countOfTrue + 1 : countOfTrue), 0) === 1;

      if (isOnlyOneSelected && receiveTypes[receiveType]) {
        return;
      }

      setReceiveTypes(types => ({ ...types, [receiveType]: !types[receiveType] }));
    },
    [setReceiveTypes, receiveTypes],
  );

  return (
    <>
      <StatusBar barStyle="light-content" />
      <ScreenHeader
        text={t('Filter')}
        onPress={navigation.goBack}
        transparent
        rightButton={
          <TouchableOpacity onPress={onPressReset}>
            <Reset>{t('Reset')}</Reset>
          </TouchableOpacity>
        }>
        <Icon name={EIconsNames.close} width={15} height={18} />
      </ScreenHeader>

      <ScrollWrapper contentContainerStyle={{ paddingBottom: 50 }} showsVerticalScrollIndicator={false}>
        <ToggleWrapper style={{ marginBottom: 16 }}>
          <FilterToggle
            text={t('Shops with reusable bowls')}
            isActive={reusableDishesOnly}
            onChange={onSetReusableDishesOnly}
          />
        </ToggleWrapper>
        <ToggleWrapper>
          <FilterToggle text={t('Only opened shops')} isActive={isProviderClosed} onChange={onSetIsProvidersClosed} />
        </ToggleWrapper>
        <FilterSection heading={t('How would you like it?')}>
          <SelectRow>
            <Selector
              text={t('Pick up myself')}
              selected={receiveTypes[ReceiveType.pickUp]}
              onPress={onSetReceiveType(ReceiveType.pickUp)}
              width={i18next.language === 'en' ? 100 : 112}
            />
            <Selector
              text={t('Have it delivered')}
              selected={receiveTypes[ReceiveType.delivery]}
              onPress={onSetReceiveType(ReceiveType.delivery)}
              width={i18next.language === 'en' ? 100 : 112}
            />
            <Selector
              text={t('Eat in the restauraunt')}
              selected={receiveTypes[ReceiveType.dineIn]}
              onPress={onSetReceiveType(ReceiveType.dineIn)}
              width={i18next.language === 'en' ? 100 : 112}
            />
          </SelectRow>
        </FilterSection>
        <FilterSection heading={t('Longest preparation time')}>
          <SelectRow>
            <Selector text={t('All')} selected={preparation.all} onPress={onSetPreparation('all')} />
            <Selector text={t('5 min')} selected={preparation['00:05']} onPress={onSetPreparation('00:05')} />
            <Selector text={t('15 min')} selected={preparation['00:15']} onPress={onSetPreparation('00:15')} />
            <Selector text={t('30 min')} selected={preparation['00:30']} onPress={onSetPreparation('00:30')} />
          </SelectRow>
        </FilterSection>

        <FilterSection heading={t('Lowest Rating')}>
          <SelectRow>
            <Selector text={t('All')} selected={rating.all} onPress={onSetRating('all')} />
            <Selector
              text={t('3 ')}
              icon={rating[3] ? EIconsNames.starWhite : EIconsNames.starBlack}
              selected={rating[3]}
              onPress={onSetRating('3')}
            />
            <Selector
              text={t('4 ')}
              icon={rating[4] ? EIconsNames.starWhite : EIconsNames.starBlack}
              selected={rating[4]}
              onPress={onSetRating('4')}
            />
            <Selector
              text={t('5 ')}
              icon={rating[5] ? EIconsNames.starWhite : EIconsNames.starBlack}
              selected={rating[5]}
              onPress={onSetRating('5')}
            />
          </SelectRow>
        </FilterSection>

        <FilterSection heading={t('Sort')}>
          <SelectRow>
            <Selector text={t('Rating')} selected={sort.rating} onPress={onSetSort('rating')} width={112} />
            <Selector
              text={t('Distance')}
              isDisable={!hasAccessLocation}
              selected={sort.distance}
              onPress={onSetSort('distance')}
              width={112}
            />
            <Selector text={t('Time')} selected={sort.time} onPress={onSetSort('time')} width={112} />
          </SelectRow>
        </FilterSection>

        <SwitcherRow>
          {!isGuest ? (
            <>
              <View>
                <PreferenceText>{t(`Hide products, which I don't like`)}</PreferenceText>
                <PreferenceLink
                  activeOpacity={0.8}
                  onPress={() => {
                    navigation.navigate('EatingHabits');
                  }}>
                  <PreferenceText style={{ color: COLORS.green }}>{t('Change preference')}</PreferenceText>
                </PreferenceLink>
              </View>
              <Switch
                value={incompatible}
                onValueChange={onSelectIncompatible}
                trackColor={{ false: COLORS.charcoal, true: COLORS.tabasco }}
                thumbColor={COLORS.eggWhite}
                ios_backgroundColor={COLORS.charcoal}
              />
            </>
          ) : (
            <PreferenceLink activeOpacity={0.8} onPress={() => navigation.navigate('Welcome')}>
              <PreferenceText style={{ color: COLORS.green }}>{t('Sign up to add preferences')}</PreferenceText>
            </PreferenceLink>
          )}
        </SwitcherRow>
        <ButtonWrapper>
          <Button text={t('Apply filters')} onPress={onPressApply} width={95} theme={EButtonTheme.black} />
        </ButtonWrapper>
      </ScrollWrapper>
    </>
  );
};

const SwitcherRow = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  width: 100%;
  padding: 16px;
  align-items: center;
  margin-bottom: 24;
`;

const SelectRow = styled(View)`
  flex-direction: row;
  justify-content: space-between;
`;

const PreferenceLink = styled(TouchableOpacity)``;

const PreferenceText = styled(Text)`
  font-size: 16px;
  line-height: 20px;
  color: ${COLORS.charcoal};
  letter-spacing: -0.4px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
`;

const ButtonWrapper = styled(View)`
  align-items: center;
  padding-top: 25;
  background: #dfdaca;
  width: 100%;
`;

const ScrollWrapper = styled(ScrollView)`
  width: 100%;
  flex: 1;
`;

const Reset = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 18px;
  line-height: 28px;
  color: ${COLORS.eggWhite};
`;

const ToggleWrapper = styled(View)`
  padding-left: 16;
  margin-bottom: 24;
`;
