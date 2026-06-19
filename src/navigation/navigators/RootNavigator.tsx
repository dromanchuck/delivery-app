import React, { useEffect, useRef, useCallback } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import Config from 'react-native-config';
import { useSelector, useDispatch } from 'react-redux';
import { Alert, Platform } from 'react-native';
import { useTranslation } from 'react-i18next';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import analytics from '@react-native-firebase/analytics';

import { navigationRef } from 'services/NavigationService';

import {
  ManagerNotificationModals,
  OrderModalScreen,
  CouponFormScreen,
  RecommendShopModal,
  CartProduct,
  AuthForm,
  EmailForm,
  RegistrationForm,
  TermsOfUse,
  Policy,
  HelpCenter,
  Welcome,
  EditAccount,
  EditProfile,
  ChangePassword,
  ResetEmailForm,
  SetNewPasswordForm,
  PaymentsScreen,
  EatingHabits,
  Messages,
  Cart,
  Settings,
  StatusUserActivation,
  OrderHistory,
  RateOrder,
  OrderStatus,
  RouteMap,
  BlockedAccountWarning,
  ResetEmailWarning,
  InformationScreen,
  ErrorScreen,
  GuestErrorScreen,
  MessageDetails,
  ConditionsParticipation,
  RecommendProviderMain,
  Complaint,
  NutritionSettingsScreen,
  CreateRecommendProvider,
  Recommendation,
  PotentialShop,
  Product,
  Checkout,
  Notifications,
  EcoGame,
  Vessels,
  Vessel,
  UpdateAppScreen,
  ConfirmEmail,
  ActivateUserScreen,
  Provider,
  Favorites,
  Ratings,
  SearchProducts,
  SearchMap,
  RatingsProducts,
  Dashboard,
  Filter,
  VesselsMoreInfo,
  OnboardingSustainabilityScreen,
  OnboardingFairnessScreen,
  EnableGpsScreen,
  PayPalAcceptPayment,
} from 'pages';

import { logOutAction } from 'core';
import { getProfile, selectIsNeedToUpdate } from 'core/selectors';
import { COLORS } from 'core/constants';
import { isAndroid } from 'services/PlatformService';

import { SCREENS } from '../constants';
import { screenOptions } from '../screenOptions';
import { ProvidersNavigator } from './ProvidersNavigator';

const { Navigator, Screen } = createNativeStackNavigator();

const linkingConfig = {
  prefixes: [Config.APP_SCHEME, Config.UNIVERSAL_LINK_URL],
  config: {
    screens: {
      SetNewPasswordForm: 'auth/restore/:token',
      StatusUserActivation: 'user/activation/:status',
      StatusUserActivationWithoutStatus: 'user/activation',
      ProvidersNavigator: 'shop/:shopName',
    },
  },
};

export const RootNavigator = () => {
  const { authorized, isActive: isActiveUser, error } = useSelector(getProfile);
  const isNeedToUpdate = useSelector(selectIsNeedToUpdate);

  const dispatch = useDispatch();
  const { t } = useTranslation('auth');
  const routeNameRef = useRef<string | undefined>('');

  useEffect(() => {
    if (error?.message && error.message === 'Given user is deleted') {
      Alert.alert(t('Your account is deleted'), '');

      setTimeout(() => {
        navigationRef?.current?.reset({
          index: 0,
          routes: [{ name: 'Welcome' }],
        });

        dispatch(logOutAction());
      }, 300);
    }
  }, [error]);

  const onStateChange = useCallback(async () => {
    const previousRouteName = routeNameRef.current;
    const currentRouteName = navigationRef?.current?.getCurrentRoute?.().name;

    if (previousRouteName !== currentRouteName) {
      await analytics().logScreenView({
        screen_name: currentRouteName,
        screen_class: currentRouteName,
      });
    }

    routeNameRef.current = currentRouteName;
  }, [navigationRef, routeNameRef]);

  if (isNeedToUpdate) {
    return (
      <NavigationContainer>
        <Navigator
          screenOptions={{
            gestureEnabled: false,
            headerShown: false,
            contentStyle: { backgroundColor: COLORS.eggWhite },
          }}>
          <Screen name={SCREENS.UpdateApp} component={UpdateAppScreen} />
        </Navigator>
      </NavigationContainer>
    );
  }

  if (!isActiveUser) {
    return (
      <NavigationContainer>
        <Navigator
          screenOptions={{
            gestureEnabled: false,
            headerShown: false,
            contentStyle: { backgroundColor: COLORS.eggWhite },
          }}>
          <Screen name={SCREENS.ActivateUserScreen} component={ActivateUserScreen} />
          <Screen name={SCREENS.ConfirmationEmail} component={ConfirmEmail} />
        </Navigator>
      </NavigationContainer>
    );
  }

  return (
    <NavigationContainer ref={navigationRef} onStateChange={onStateChange} linking={linkingConfig}>
      <Navigator
        screenOptions={{
          gestureEnabled: false,
          headerShown: false,
          animation: isAndroid
            ? Number(Platform?.constants?.Release) > 10
              ? 'slide_from_bottom'
              : 'default'
            : 'slide_from_right',
          contentStyle: { backgroundColor: COLORS.eggWhite },
        }}>
        <Screen name={SCREENS.ProvidersNavigator} component={ProvidersNavigator} />
        {!authorized && (
          <>
            <Screen name={SCREENS.EmailForm} component={EmailForm} />
            <Screen name={SCREENS.AuthForm} component={AuthForm} />
            <Screen name={SCREENS.RegistrationForm} component={RegistrationForm} />
          </>
        )}

        <Screen name={SCREENS.Welcome} component={Welcome} />
        <Screen name={SCREENS.EditAccount} component={EditAccount} />
        <Screen name={SCREENS.EditProfile} component={EditProfile} />
        <Screen name={SCREENS.ConfirmationEmail} component={ConfirmEmail} />
        <Screen name={SCREENS.PaymentsScreen} component={PaymentsScreen} />
        <Screen name={SCREENS.EatingHabits} component={EatingHabits} />
        <Screen name={SCREENS.SetNewPasswordForm} component={SetNewPasswordForm} />
        <Screen name={SCREENS.ResetEmailForm} component={ResetEmailForm} />
        <Screen name={SCREENS.Messages} component={Messages} />
        <Screen name={SCREENS.MessageDetails} component={MessageDetails} />
        <Screen name={SCREENS.Cart} component={Cart} />
        <Screen name={SCREENS.Checkout} component={Checkout} />
        <Screen name={SCREENS.Settings} component={Settings} />
        <Screen name={SCREENS.StatusUserActivationWithoutStatus} component={StatusUserActivation} />
        <Screen name={SCREENS.StatusUserActivation} component={StatusUserActivation} />
        <Screen name={SCREENS.ErrorScreen} component={ErrorScreen} />
        <Screen name={SCREENS.GuestErrorScreen} component={GuestErrorScreen} />
        <Screen name={SCREENS.OrderHistory} component={OrderHistory} />
        <Screen name={SCREENS.RateOrder} component={RateOrder} />
        <Screen name={SCREENS.OrderStatus} component={OrderStatus} />
        <Screen name={SCREENS.RouteMap} component={RouteMap} />
        <Screen name={SCREENS.InformationScreen} component={InformationScreen} />
        <Screen name={SCREENS.ChangePassword} component={ChangePassword} />
        <Screen name={SCREENS.TermsOfUse} component={TermsOfUse} />
        <Screen name={SCREENS.Policy} component={Policy} />
        <Screen name={SCREENS.HelpCenter} component={HelpCenter} />
        <Screen name={SCREENS.BlockedAccountWarning} component={BlockedAccountWarning} />
        <Screen name={SCREENS.ResetEmailWarning} component={ResetEmailWarning} />
        <Screen name={SCREENS.RecommendProviderMain} component={RecommendProviderMain} />
        <Screen name={SCREENS.ConditionsParticipation} component={ConditionsParticipation} />
        <Screen name={SCREENS.OnboardingSustainabilityScreen} component={OnboardingSustainabilityScreen} />
        <Screen name={SCREENS.OnboardingFairnessScreen} component={OnboardingFairnessScreen} />
        <Screen name={SCREENS.EnableGpsScreen} component={EnableGpsScreen} />
        <Screen name={SCREENS.Complaint} component={Complaint} />
        <Screen name={SCREENS.NutritionSettings} component={NutritionSettingsScreen} />
        <Screen name={SCREENS.CreateRecommendProvider} component={CreateRecommendProvider} />
        <Screen name={SCREENS.Recommendation} component={Recommendation} />
        <Screen name={SCREENS.PotentialShop} component={PotentialShop} />
        <Screen name={SCREENS.Product} component={Product} />
        <Screen name={SCREENS.Notifications} component={Notifications} />
        <Screen name={SCREENS.EcoGame} component={EcoGame} />
        <Screen name={SCREENS.Vessels} component={Vessels} />
        <Screen name={SCREENS.Vessel} component={Vessel} />
        <Screen name={SCREENS.VesselsMoreInfo} component={VesselsMoreInfo} />
        <Screen name={SCREENS.CartProduct} component={CartProduct} />
        <Screen
          name={SCREENS.ManagerNotificationModals}
          component={ManagerNotificationModals}
          options={screenOptions}
        />
        <Screen name={SCREENS.OrderModalScreen} component={OrderModalScreen} options={screenOptions} />
        <Screen name={SCREENS.CouponForm} component={CouponFormScreen} options={screenOptions} />
        <Screen name={SCREENS.RecommendShopModal} component={RecommendShopModal} options={screenOptions} />
        <Screen name={SCREENS.SearchMap} component={SearchMap} />
        <Screen name={SCREENS.Provider} component={Provider} />
        <Screen name={SCREENS.Favorites} component={Favorites} />
        <Screen name={SCREENS.Ratings} component={Ratings} />
        <Screen name={SCREENS.SearchProductsScreen} component={SearchProducts} />
        <Screen name={SCREENS.RatingsProducts} component={RatingsProducts} />
        <Screen name={SCREENS.Dashboard} component={Dashboard} />
        <Screen name={SCREENS.Filter} component={Filter} />
        <Screen name={SCREENS.PayPalAcceptPayment} component={PayPalAcceptPayment} />
      </Navigator>
    </NavigationContainer>
  );
};
