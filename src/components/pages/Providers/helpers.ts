import AsyncStorage from '@react-native-community/async-storage';
import PushNotification from 'react-native-push-notification';
import { Dispatch } from 'redux';

import { startPush } from 'core';
import { stopPushApp } from 'core/reducers/AuthReducer';
import { isAndroid, isIOS } from 'services/PlatformService';

export const getPushPermission = async (isGuest: boolean, dispatch: Dispatch, navigation: any) => {
  if (!isGuest) {
    if (isIOS) {
      await PushNotification.requestPermissions();
    }

    const enabled = await AsyncStorage.getItem('hasPushNotifications');
    const isInstalled = (await AsyncStorage.getItem('is_installed')) || '';

    PushNotification.checkPermissions((permissions) => {
      const allowed = permissions.alert;

      if (isIOS) {
        if (!allowed && enabled === 'true' && JSON.parse(isInstalled)) {
          navigation.navigate('ManagerNotificationModals', { modalType: 'modalPushProviders' });
          return;
        }
      }

      if (isAndroid) {
        if (!allowed && enabled === 'true') {
          navigation.navigate('ManagerNotificationModals', { modalType: 'modalPushProviders' });
          return;
        }
      }

      if ((allowed && enabled === 'true') || (allowed && enabled === null)) {
        dispatch(startPush());
        AsyncStorage.setItem('hasPushNotifications', String(true));
      }

      if (allowed && enabled === 'false') {
        dispatch(stopPushApp());
      }
    });
  }
};
