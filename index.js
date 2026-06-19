/**
 * @format
 */

import { AppRegistry, AppState } from 'react-native';
import Config from 'react-native-config';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import AsyncStorage from '@react-native-community/async-storage';

import App from './App';
import { name as appName } from './app.json';
import { authService } from 'services/AuthService';
import { guestService } from 'services/GuestService';
import { providersService } from 'services/ProvidersService';
import { productItemService } from 'services/ProductItemService';
import { shoppingCartService } from 'services/ShoppingCartService';
import { productsService } from 'services/ProductsService';
import { userService } from 'services/UserService';
import { forgotPassService } from 'services/ForgotPassService';
import { stripeService } from 'services/StripeService';
import { paymentService } from 'services/PaymentService';
import { googleAuthService, appleAuthService, facebookAuthService } from 'services/SocialAuth';
import { ordersService } from 'services/OrdersService';
import { firebaseService } from 'services/FirebaseService';
import { messagesService } from 'services/MessagesService';
import { recommendProviderService } from 'services/RecommendProviderService';
import { settingsService } from 'services/SettingsService';
import { couponService } from 'services/CouponService';
import { navigate } from 'services/NavigationService';
import { isIOS } from 'services/PlatformService';
import { notificationsCenterService } from 'services/NotificationsCenterService';
import { mapService } from 'services/MapService';
import { vesselsService } from 'services/VesselsService';

import './i18n';
import { getGoogleConfig } from 'helpers/signIn';
import { complaintService } from 'services/ComplaintService';
import 'react-native-gesture-handler';
import { store } from 'core';
import { Notifications } from 'core/types';

authService.setCredentials({ URL: Config.REACT_API_URL });
guestService.setCredentials({ URL: Config.REACT_API_URL });
providersService.setCredentials({ URL: Config.REACT_API_URL });
productItemService.setCredentials({ URL: Config.REACT_API_URL });
shoppingCartService.setCredentials({ URL: Config.REACT_API_URL });
productsService.setCredentials({ URL: Config.REACT_API_URL });
userService.setCredentials({ URL: Config.REACT_API_URL });
forgotPassService.setCredentials({ URL: Config.REACT_API_URL });
stripeService.setCredentials({ URL: Config.STRIPE_API_URL });
paymentService.setCredentials({ URL: Config.REACT_API_URL });
googleAuthService.setCredentials({ URL: Config.REACT_API_URL });
appleAuthService.setCredentials({ URL: Config.REACT_API_URL });
facebookAuthService.setCredentials({ URL: Config.REACT_API_URL });
ordersService.setCredentials({ URL: Config.REACT_API_URL });
firebaseService.setCredentials({ URL: Config.REACT_API_URL });
messagesService.setCredentials({ URL: Config.REACT_API_URL });
recommendProviderService.setCredentials({ URL: Config.REACT_API_URL });
complaintService.setCredentials({ URL: Config.REACT_API_URL });
settingsService.setCredentials({ URL: Config.REACT_API_URL });
couponService.setCredentials({ URL: Config.REACT_API_URL });
notificationsCenterService.setCredentials({ URL: Config.REACT_API_URL });
mapService.setCredentials({ URL: 'https://api.mapbox.com/geocoding/v5' });
vesselsService.setCredentials({ URL: Config.REACT_API_URL });

authService.prefix = 'api/client';
guestService.prefix = 'oauth';
providersService.prefix = 'api/client/providers';
productItemService.prefix = 'api/client/providers';
shoppingCartService.prefix = 'api/client/shopping_carts';
productsService.prefix = 'api/client/products';
userService.prefix = 'api/client';
forgotPassService.prefix = 'api/client';
paymentService.prefix = 'api/client/payments/payment_methods';
googleAuthService.prefix = 'oauth2/social/sign-up';
appleAuthService.prefix = 'oauth2/social/sign-up';
facebookAuthService.prefix = 'oauth2/social/sign-up';
ordersService.prefix = 'api/client';
firebaseService.prefix = 'api/client/devices';
messagesService.prefix = 'api/client/messages';
recommendProviderService.prefix = 'api/client/shops';
complaintService.prefix = 'api/client/orders';
settingsService.prefix = 'api/client/settings';
couponService.prefix = 'api/client/coupons';
notificationsCenterService.prefix = 'api/client/notification-settings';
vesselsService.prefix = 'api/client/users';

googleAuthService.setConfig(getGoogleConfig());

try {
  googleAuthService?.configure();
} catch (err) {}

let backgroundNotification;

if (isIOS) {
  AsyncStorage.getItem('is_installed').then((isInstalled) => {
    if (isInstalled === 'true') {
      function appOpenedByNotificationTap(notification) {
        let notificationInterval = setInterval(() => {
          if (isInstalled === 'true' && store.getState()?.auth?.email.length > 0) {
            if (notification['_data']['type'] === Notifications.MESSAGE) {
              navigate('Messages', { fromPush: true });
              clearInterval(notificationInterval);
              return;
            }

            if (notification['_data']['type']?.includes('ORDER_RATING_REMIND')) {
              navigate('RateOrder', {
                orderID: notification['_data'].orderId,
                orderProducts: [],
                fromPush: true,
              });
              clearInterval(notificationInterval);
              return;
            }

            if (notification['_data']['type']?.includes('COUPON')) {
              navigate('PaymentsScreen', { selectedIndex: 1, fromPush: true });
              clearInterval(notificationInterval);
              return;
            }

            if (notification['_data']['type']?.includes('ORDER')) {
              navigate('OrderStatus', { id: notification['_data'].orderId, fromPush: true });
              clearInterval(notificationInterval);
              return;
            }

            if (notification['_data']['type']?.includes('VESSEL')) {
              navigate('Vessels', { fromPush: true });
              clearInterval(notificationInterval);
              return;
            }
          }
        });
      }

      PushNotificationIOS.getInitialNotification().then(function (notification) {
        if (notification != null) {
          appOpenedByNotificationTap(notification);
        }
      });
      PushNotificationIOS.addEventListener('localNotification', function (notification) {
        if (AppState.currentState === 'background') {
          backgroundNotification = notification;
        }
      });
      AppState.addEventListener('change', function (new_state) {
        if (new_state === 'active' && backgroundNotification != null) {
          appOpenedByNotificationTap(backgroundNotification);
          backgroundNotification = null;
        }
      });
    }
  });
}

AppRegistry.registerComponent(appName, () => App);
