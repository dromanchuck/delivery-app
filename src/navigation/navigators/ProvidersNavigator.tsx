import React from 'react';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { BottomCartIndicator, BottomTabBar } from 'organisms';
import {
  Providers,
  SearchProviders,
  OnboardingSustainabilityScreen,
  OrderHistory,
  UserProfile,
  GuestProfile,
} from 'pages';

import { IState } from 'core/types';
import { SCREENS } from '../constants';
import { COLORS } from 'core/constants';
import { selectIsGuest } from 'core/selectors';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

export const ProvidersNavigator = () => {
  const isAfterInstallation = useSelector(({ bootstrap: { isAfterInstallation } }: IState) => isAfterInstallation);
  const isGuest = useSelector(selectIsGuest);

  if (isAfterInstallation) {
    return (
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          stackAnimation: 'slide_from_right',
          contentStyle: { backgroundColor: COLORS.eggWhite },
        }}>
        <Stack.Screen name={SCREENS.OnboardingSustainabilityScreen} component={OnboardingSustainabilityScreen} />
      </Stack.Navigator>
    );
  }

  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      sceneContainerStyle={{ backgroundColor: 'transparent' }}
      tabBar={props => (
        <>
          <BottomCartIndicator pickBottom={false} />
          <BottomTabBar {...props} />
        </>
      )}>
      <Tab.Screen name={SCREENS.Providers} component={Providers} />
      <Tab.Screen name={SCREENS.SearchProviders} component={SearchProviders} />
      <Tab.Screen name={SCREENS.OrderHistoryTab} component={OrderHistory} />
      <Tab.Screen name={SCREENS.Account} component={isGuest ? GuestProfile : UserProfile} />
    </Tab.Navigator>
  );
};
