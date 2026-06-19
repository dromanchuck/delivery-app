import firebase from '@react-native-firebase/app';
import AsyncStorage from '@react-native-community/async-storage';
import { eventChannel } from 'redux-saga';
import { Platform } from 'react-native';
import { getUniqueId } from 'react-native-device-info';
import messaging from '@react-native-firebase/messaging';
import { getVersion } from 'react-native-device-info';

import { PushNotAllowed, PushNotEnabled } from '../errors';
import { BaseService } from './BaseService';

class FirebaseService extends BaseService {
  public async checkPermission() {
    return await firebase.messaging().hasPermission();
  }

  public async getToken() {
    return await firebase.messaging().getToken();
  }

  public async getListener() {
    return eventChannel((emitter) => {
      return messaging().onMessage((notification) => {
        emitter(notification);
      });
    });
  }

  public async registerToken({
    token,
    push_notification_enabled,
  }: {
    push_notification_enabled: boolean;
    token: string;
  }) {
    return this.post('', {
      token,
      os: Platform.OS.toUpperCase(),
      os_version: Platform.Version,
      device_id: getUniqueId(),
      application_type: 'CLIENT',
      push_notification_enabled,
      websocket_notification_enabled: true,
      ws_notification_enabled: true,
      app_version: getVersion(),
    });
  }

  public async canRun() {
    const allowed = await this.checkPermission();
    const enabled = await AsyncStorage.getItem('hasPushNotifications');

    if (allowed && Boolean(enabled)) {
      const token = await this.getToken();
      try {
        await this.registerToken({ token, push_notification_enabled: true });
      } catch (err) {
        const {
          status,
          data: { message },
        } = err.response;
        if (status === 400 && message.toLowerCase() === 'Given device info already exists'.toLowerCase()) {
          return true;
        }
        throw err;
      }
      return true;
    }

    if (!enabled) {
      throw new PushNotEnabled();
    }

    if (!allowed) {
      throw new PushNotAllowed();
    }
  }

  public async stopPushApp() {
    const token = await this.getToken();
    try {
      await this.registerToken({ token, push_notification_enabled: false });
    } catch (err) {
      const {
        status,
        data: { message },
      } = err.response;
      if (status === 400 && message.toLowerCase() === 'Given device info already exists'.toLowerCase()) {
        return true;
      }
      throw err;
    }
  }

  public onTokenRefreshListener() {
    return eventChannel((emitter) => {
      return firebase.messaging().onTokenRefresh((fcmToken) => {
        emitter(fcmToken);
      });
    });
  }
}

export const firebaseService = new FirebaseService();
