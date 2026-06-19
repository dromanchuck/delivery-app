import React, { useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { View, Text, FlatList, StatusBar } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackNavigationProp } from '@react-navigation/stack';
import { useDispatch, useSelector } from 'react-redux';
import { Switch } from 'react-native-gesture-handler';
import Image from 'react-native-fast-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenHeader } from 'molecules';
import { selectUserHabits } from 'selectors';
import { SuspenseView, EIconsNames, Icon } from 'atoms';
import { applyHabitsAction, IUpdateHabit, saveHabitsAction, IUserHabit, getUserPreferences } from 'core';
import { getFontFamily } from 'services/FontService';
import { WINDOW_HEIGHT, WINDOW_WIDTH } from 'services/PlatformService';
import { COLORS } from 'core/constants';

interface IProps {
  navigation: StackNavigationProp<{}>;
}

export const EatingHabits = ({ navigation }: IProps) => {
  const { t } = useTranslation('eatingHabits');
  const dispatch = useDispatch();
  const { bottom } = useSafeAreaInsets();

  useEffect(() => {
    dispatch(getUserPreferences());
  }, [dispatch]);

  const userHabits = useSelector(selectUserHabits);

  const pushUpdatedHabits = (habit: IUpdateHabit) => dispatch(applyHabitsAction(habit));
  const saveUpdatedHabits = (habit: IUserHabit) => dispatch(saveHabitsAction(habit));

  const onChangeHabit = (habit: IUserHabit) => {
    const { id: custom_field_id, value } = habit;

    saveUpdatedHabits(habit);

    pushUpdatedHabits({
      custom_field_id,
      value: !value,
    });
  };

  const renderFlatlistHeader = useCallback(
    () => (
      <HabitsDescription>
        <HabitsHeading>{t('Which ingredients do you eat ?')}</HabitsHeading>
        <HabitsParagraph>{t('Products containing ingredients, that you don’t')}</HabitsParagraph>
        <HabitsParagraph>{t('want to eat, won’t show up the listing')}</HabitsParagraph>
      </HabitsDescription>
    ),
    [t],
  );

  const renderFlatlistFooter = useCallback(
    () => (
      <Footer>
        <FooterText>{t('bottomText')}</FooterText>
      </Footer>
    ),
    [t],
  );

  const renderItem = useCallback(
    ({ item, index }: { item: IUserHabit; index: number }) => {
      const { value, icon_url, name } = item;

      return (
        <Row>
          <SettingsIconWrapper active={!value}>
            <HabitIcon active={!value} source={{ uri: icon_url }} />
          </SettingsIconWrapper>
          <SettingsItem>
            <HabitText active={!value}>{name}</HabitText>
            <Switch
              value={!value}
              onValueChange={() => onChangeHabit(item)}
              trackColor={{ false: COLORS.charcoal, true: COLORS.tabasco }}
              ios_backgroundColor={COLORS.charcoal}
              thumbColor={COLORS.eggWhite}
            />
          </SettingsItem>
        </Row>
      );
    },
    [onChangeHabit],
  );

  return (
    <>
      <StatusBar animated barStyle="light-content" />
      <EatingHabitsWrapper>
        <ScreenHeader text={t('Preferences')} onPress={navigation.goBack} transparent>
          <Icon name={EIconsNames.arrow} width={24} height={24} />
        </ScreenHeader>
        <Ingredients>
          <SuspenseView loading={!Boolean(userHabits && userHabits.length)} indicatorColor={COLORS.charcoal}>
            <List
              ListHeaderComponent={renderFlatlistHeader}
              ListFooterComponent={renderFlatlistFooter}
              data={userHabits}
              contentContainerStyle={{ paddingBottom: bottom + 200 }}
              renderItem={renderItem}
              keyExtractor={(item: IUserHabit) => String(item.id)}
            />
          </SuspenseView>
        </Ingredients>
      </EatingHabitsWrapper>
    </>
  );
};

const HabitsHeading = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-size: 36px;
  line-height: 48px;
  color: ${COLORS.charcoal};
  text-align: left;
  margin: 0 16px;
`;

const HabitsParagraph = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  text-align: center;
  font-size: 16px;
  line-height: 24px;
  text-align: center;
  color: ${COLORS.charcoal};
  text-align: left;
  margin: 0 16px;
`;

const HabitsDescription = styled(View)`
  margin: 32px 0;
`;

const HabitIcon = styled(Image)<{ active: boolean }>`
  width: 56px;
  height: 56px;
  margin-left: 0;
  margin-top: 0;
  opacity: ${({ active }) => (active ? 1 : 0.6)};
`;

const HabitText = styled(Text)<{ active: boolean }>`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 18px;
  line-height: 28px;
  color: ${({ active }) => (active ? COLORS.charcoal : COLORS.charcoalLight)};
  width: ${WINDOW_WIDTH - 190};
`;

const Footer = styled(View)`
  margin: 23px 16px 0;
`;

const FooterText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  text-align: center;
  font-size: 14px;
  line-height: 20px;
  text-align: center;
  color: #868686;
  text-align: left;
`;

const Row = styled(View)`
  flex-direction: row;
  align-items: center;
  margin-left: 16px;
`;

const SettingsIconWrapper = styled(View)<{ active: boolean }>`
  width: 40px;
  height: 40px;
  background-color: ${({ active }) => (active ? COLORS.tabasco : COLORS.divider)};
  border-radius: 20px;
  align-items: center;
  justify-content: center;
  border: 2px solid ${({ active }) => (active ? COLORS.charcoal : COLORS.divider)};
`;

const SettingsItem = styled(View)`
  flex-direction: row;
  border-bottom-width: 1px;
  border-bottom-color: #d4cebd;
  padding: 16px 17px 16px 0;
  margin-left: 20px;
  flex: 1;
  align-items: center;
  justify-content: space-between;
`;

const List = styled(FlatList)`
  width: 100%;
`;

const EatingHabitsWrapper = styled(View)`
  height: 100%;
  height: ${WINDOW_HEIGHT + 50};
`;

const Ingredients = styled(View)`
  width: 100%;
  min-height: ${WINDOW_HEIGHT - 20};
`;
