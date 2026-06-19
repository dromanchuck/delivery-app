import React, { useEffect, useRef, useState } from 'react';
import { StatusBar, Keyboard, AppState, Text, TextInput, Linking } from 'react-native';
import Config from 'react-native-config';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-community/async-storage';
import * as Sentry from '@sentry/react-native';
import { MessageBar } from 'react-native-messages';
import { addEventListener } from '@react-native-community/netinfo';
import messaging from '@react-native-firebase/messaging';
import { setJSExceptionHandler, setNativeExceptionHandler } from 'react-native-exception-handler';
import { Portal } from 'react-native-paper';
import { enableScreens, enableFreeze } from 'react-native-screens';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { store } from 'core/store';
import { RootNavigator } from 'navigation';
import { KeyboardRegulator, FlashMessage } from 'atoms';
import { bootstrapAppAction, refreshAppAction } from 'core/reducers/AuthReducer';
import { ErrorBoundary } from 'organisms';
import { IState, Notifications } from 'core/types';
import { navigate } from 'services/NavigationService';
import { isIOS } from 'services/PlatformService';
import { reportService } from 'services/ReportService';
import { getProviderBySlug, setSlug } from 'core/reducers/ProvidersReducer';
import { flashMessageService } from 'services/FlashMessageService';

enableScreens(true);
enableFreeze(true);

Sentry.init({
  dsn: Config.SENTRY_API_URL,
  environment: Config.ENV,
});

const useMount = func => useEffect(() => func(), []);

const useInitialURL = () => {
  const [url, setUrl] = useState(null);
  const [processing, setProcessing] = useState(true);

  useMount(() => {
    const getUrlAsync = async () => {
      const initialUrl = await Linking.getInitialURL();

      setTimeout(() => {
        setUrl(initialUrl);
        setProcessing(false);
      }, 1000);
    };

    getUrlAsync();
  });

  return { url, processing };
};

const AppComponent = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    /// TODO will need for future testing
    const breakTokens = async () => {
      AsyncStorage.setItem(
        'user_token',
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE1ODMxMzg1OTgsInVzZXJfbmFtZSI6Imd1ZXN0IiwiYXV0aG9yaXRpZXMiOlsiR1VFU1QiXSwianRpIjoiODNjYWQzODMtNjQ5Zi00NDc1LTkwMjctMjRkMjliZTBiNzQ5IiwiY2xpZW50X2lkIjoicGlxLWNsaWVudCIsInNjb3BlIjpbImNsaWVudCJdfQ.zdahdlGT0kb3JuWjPx5Tg1b49eFcu9UufZC9qN4rPSo',
      );
      AsyncStorage.setItem(
        'refresh_token',
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX25hbWUiOiJndWVzdCIsInNjb3BlIjpbImNsaWVudCJdLCJhdGkiOiI4M2NhZDM4My02NDlmLTQ0NzUtOTAyNy0yNGQyOWJlMGI3NDkiLCJleHAiOjE1ODMyMjEzOTgsImF1dGhvcml0aWVzIjpbIkdVRVNUIl0sImp0aSI6IjYyZGZhODRiLTY5N2YtNDMxMS04YjJlLTU0YjBkYjU0N2FjNiIsImNsaWVudF9pZCI6InBpcS1jbGllbnQifQ.-JHQ1HVTWMNdC6mtr88gnN1-OSHHA4lSkiDm-qhm__Y',
      );
    };

    dispatch(bootstrapAppAction());
    Keyboard.dismiss();
  }, [dispatch]);

  const appState = useRef(AppState.currentState);

  const _handleAppStateChange = nextAppState => {
    if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
      AsyncStorage.getItem('is_installed').then(isInstalled => {
        if (isInstalled === 'true') {
          dispatch(refreshAppAction());
        }
        if (!isIOS && isInstalled === 'true') {
          const appOpenedByNotificationTap = notification => {
            let notificationInterval = setInterval(() => {
              if (store.getState()?.auth?.email.length > 0) {
                if (notification['data']['type'] === Notifications.MESSAGE) {
                  navigate('Messages', { fromPush: true });
                  clearInterval(notificationInterval);
                  return;
                }
                if (notification['data']['type']?.includes('ORDER_RATING_REMIND')) {
                  navigate('RateOrder', { orderID: notification['data'].orderId, orderProducts: [], fromPush: true });
                  clearInterval(notificationInterval);
                  return;
                }
                if (notification['data']['type']?.includes('ORDER')) {
                  navigate('OrderStatus', { id: notification['data'].orderId, fromPush: true });
                  clearInterval(notificationInterval);
                  return;
                }
                if (notification['data']['type']?.includes('VESSEL')) {
                  navigate('Vessels', { fromPush: true });
                  clearInterval(notificationInterval);
                  return;
                }
                if (notification['data']['type']?.includes('COUPON_ATTACHED')) {
                  navigate('PaymentsScreen', { selectedIndex: 1, fromPush: true });
                  clearInterval(notificationInterval);
                  return;
                }
              }
            }, 1000);
          };

          messaging().onNotificationOpenedApp(remoteMessage => {
            appOpenedByNotificationTap(remoteMessage);
          });

          messaging()
            .getInitialNotification()
            .then(remoteMessage => {
              if (remoteMessage) {
                appOpenedByNotificationTap(remoteMessage);
              }
            });
        }
      });
    }
    appState.current = nextAppState;
  };

  useEffect(() => {
    const listner = AppState.addEventListener('change', _handleAppStateChange);

    return () => {
      listner.remove();
    };
  }, [_handleAppStateChange]);

  let [connected, setConnected] = useState(false);

  useEffect(() => {
    const listner = addEventListener(newInfo => setConnected(newInfo.isConnected));

    return listner;
  }, [setConnected]);

  const bootstrapFinished = useSelector(({ bootstrap: { finished } }: IState) => finished);

  const [appStartDelayFinished, setAppStartDelayFinished] = useState(false);

  useEffect(() => {
    if (!connected && bootstrapFinished && !appStartDelayFinished) {
      setTimeout(() => {
        setAppStartDelayFinished(true);
      }, 5000);
    }

    if (!connected && bootstrapFinished && appStartDelayFinished) {
      flashMessageService.showErrorMessage({ text: 'No internet connection' });
    }
  }, [connected, bootstrapFinished, appStartDelayFinished]);

  const errorHandler = (e, isFatal) => {
    if (isFatal) {
      reportService.reportMsg('ErrorHandler. ' + `Error: ${isFatal ? 'Fatal:' : ''} ${e.name} ${e.message}`);
    }
  };

  setJSExceptionHandler(errorHandler, true);

  setNativeExceptionHandler(errorString => {
    reportService.reportMsg('NativeExceptionHandler:' + errorString);
  });

  const { url: initialUrl, processing } = useInitialURL();

  useEffect(() => {
    if (!isIOS) {
      if (initialUrl) {
        const shopSlug = initialUrl?.split('/shop/')?.[1];

        if (shopSlug) {
          dispatch(getProviderBySlug({ shopSlug, loadProviders: true }));
        }

        AsyncStorage.getItem('is_installed').then(isInstalled => {
          if (!isInstalled) {
            dispatch(setSlug(shopSlug));
          }
        });
      }
    }

    Linking.addEventListener('url', url => {
      const shopSlug = url?.url?.split('/shop/')?.[1];

      if (shopSlug) {
        dispatch(getProviderBySlug({ shopSlug, loadProviders: false }));
      }

      AsyncStorage.getItem('is_installed').then(isInstalled => {
        if (!isInstalled) {
          dispatch(setSlug(shopSlug));
        }
      });
    });
  }, [initialUrl]);

  return (
    <ErrorBoundary>
      <StatusBar barStyle="light-content" />

      {!isIOS ? (
        <SafeAreaProvider>{!processing && <RootNavigator />}</SafeAreaProvider>
      ) : (
        <SafeAreaProvider>
          <RootNavigator />
        </SafeAreaProvider>
      )}

      <MessageBar messageComponent={FlashMessage} />
    </ErrorBoundary>
  );
};

const App = () => (
  <Provider store={store}>
    <KeyboardRegulator>
      <Portal.Host>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <AppComponent />
        </GestureHandlerRootView>
      </Portal.Host>
    </KeyboardRegulator>
  </Provider>
);

export default Config.STORYBOOK_START === 'yes' ? require('./storybook').default : App;

Text.defaultProps = Text.defaultProps || {};

if (Text?.defaultProps) {
  Text.defaultProps.allowFontScaling = false;
}

if (TextInput?.defaultProps) {
  TextInput.defaultProps.allowFontScaling = false;
}
