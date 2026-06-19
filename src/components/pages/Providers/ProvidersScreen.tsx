import React, { useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { Keyboard, View, StatusBar } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { useTranslation } from 'react-i18next';
import { createMaterialTopTabNavigator, MaterialTopTabBarProps } from '@react-navigation/material-top-tabs';
import { useIsFocused, useNavigation } from '@react-navigation/core';

import { ICategories } from 'core';
import { TabLabel } from 'atoms';
import { ProviderList, TabBar } from 'organisms';
import { selectProvidersAndCategories, selectProviderIsLoading, languagesSelector } from 'selectors';
import { WINDOW_WIDTH, WINDOW_HEIGHT, isAndroid } from 'services/PlatformService';
import { selectIsGuest } from 'selectors';
import { notificationService } from 'services/NotificationService';
import { COLORS } from 'core/constants';

import { PreloaderComponent as Preloader } from './Preloader';
import { getPushPermission } from './helpers';
import { EmptyProvidersList } from './ProviderList/EmptyProvidersList';
import { Header } from './Header';

const Tab = createMaterialTopTabNavigator();

type RealCategory = ICategories | Omit<ICategories, 'id'>;

const onRegister = () => {};
const onNotification = () => {};
const onOpenNotification = () => {};

if (isAndroid) {
  notificationService?.configure(onRegister, onOpenNotification, onNotification);
}

const initialLayout = { width: WINDOW_WIDTH, height: WINDOW_HEIGHT };

export const ProvidersScreen = () => {
  const { t } = useTranslation('providersList');
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const isLoading = useSelector(selectProviderIsLoading);
  const { categories, loadProvidersAfterLink } = useSelector(selectProvidersAndCategories);

  const isGuest = useSelector(selectIsGuest);
  const { activeLanguage } = useSelector(languagesSelector);
  const isFocused = useIsFocused();

  useEffect(() => {
    if ((isGuest || (activeLanguage && !isGuest)) && isFocused) {
      getPushPermission(isGuest, dispatch, navigation);
    }

    Keyboard.dismiss();
  }, [isGuest, activeLanguage, dispatch, navigation, loadProvidersAfterLink, isFocused]);

  const tabBar = useCallback((props: MaterialTopTabBarProps) => {
    return props.state.routes.length > 1 ? (
      <TabBarWrapper>
        <TabBar {...props} />
      </TabBarWrapper>
    ) : undefined;
  }, []);

  const renderCategory = useCallback(
    ({ name }: RealCategory) => {
      const isFavorites = name === 'Favorites';

      return (
        <Tab.Screen
          key={name}
          name={name}
          component={ProviderList}
          options={{
            tabBarLabel: TabLabel(t(name), isFavorites),
          }}
        />
      );
    },
    [t],
  );

  const isEmpty = !!categories.find(item => item.name === 'No providers');

  return categories.length ? (
    <>
      <StatusBar barStyle="light-content" animated={true} />
      <Header />
      {isLoading ? (
        <Preloader />
      ) : !isEmpty ? (
        <Tab.Navigator
          initialLayout={initialLayout}
          initialRouteName={'All'}
          sceneContainerStyle={{ backgroundColor: 'transparent' }}
          tabBar={tabBar}>
          {categories?.map(renderCategory)}
        </Tab.Navigator>
      ) : (
        <EmptyProvidersList />
      )}
    </>
  ) : (
    <EmptyProvidersList />
  );
};

export const TabBarWrapper = styled(View)`
  background: ${COLORS.charcoal};
  width: 100%;
  height: 48;
  flex-direction: row;
`;
