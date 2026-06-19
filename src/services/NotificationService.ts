import PushNotification, { PushNotificationObject } from 'react-native-push-notification';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import AsyncStorage from '@react-native-community/async-storage';

import { isIOS, isAndroid } from './PlatformService';
import { navigate } from './NavigationService';
import { ModalTypes } from 'pages';

export class NotificationService {
  public configure = (onRegister, onOpenNotification, onNotification) => {
    PushNotification?.configure({
      permissions: { alert: true, badge: true, sound: true },
      onRegister: function (token) {
        onRegister(token);
      },
      onNotification: function (notification) {
        if (isIOS) {
          if (notification.data.openedInForeground) {
            notification.userInteraction = true;
          }
        }

        if (isAndroid) {
          notification.userInteraction = true;
        }

        if (notification.userInteraction) {
          onOpenNotification(notification);
        }

        if (!notification.userInteraction) {
          onNotification(notification);
        }

        if (isIOS) {
          if (!notification.data.openedInForeground) {
            notification.finish('backgroundFetchResultNoData');
          }
        }

        if (isAndroid) {
          notification.finish('backgroundFetchResultNoData');
        }
      },
    });
  };

  public _buildAndroidNotification = ({ id, title, message, data = {}, options = {} }: PushNotificationObject) => ({
    id,
    autoCancel: false,
    largeIcon: options.largeIcon || 'ic_launcher',
    smallIcon: options.smallIcon || 'ic_launcher',
    bigText: message || '',
    subText: title || '',
    vibrate: options.vibrate || false,
    vibration: options.vibration || 300,
    priority: options.priority || 'high',
    importance: options.importance || 'high',
    data,
    visibility: 'public',
    channelId: 'fcm_fallback_notification_channel',
  });

  public _buildIOSNotification = ({ id, data = {}, options = {} }: PushNotificationObject) => ({
    alertAction: options.alertAction || 'view',
    category: options.category || '',
    userInfo: {
      id,
      item: data,
    },
  });

  public showNotification = (id: string, title: string, message: string, data = {}, options = {}) => {
    PushNotification.checkPermissions((permissions) => {
      const allowed = Boolean(permissions.alert);

      if (!allowed) {
        navigate('ManagerNotificationModals', { modalType: 'modalPush' });
        return;
      }
      if (allowed) {
        PushNotification.localNotification({
          ...this._buildAndroidNotification({ id, title, message, data, options }),
          ...this._buildIOSNotification({ id, title, message, data, options }),
          title: title || '',
          message: message || '',
          playSound: options.playSound || false,
          soundName: options.soundName || 'default',
          userInteraction: false,
          foreground: true,
        });
      }
    });
  };

  public cancelAllLocalNotification = () => {
    isIOS ? PushNotificationIOS.removeAllDeliveredNotifications() : PushNotification.cancelAllLocalNotifications();
  };

  public unregister = () => {
    PushNotification.unregister();
  };
}

export const notificationService = new NotificationService();

const onRegister = () => {};

const onNotification = () => {};

const onOpenNotification = () => {};

export function checkNotification() {
  notificationService.configure(onRegister, onOpenNotification, onNotification);
  PushNotification.checkPermissions((permissions) => {
    const allowed = permissions.alert;

    if (!allowed) {
      navigate('ManagerNotificationModals', { modalType: ModalTypes.modalPush });
      AsyncStorage.setItem('hasPushNotifications', String(false));
      return;
    }
  });
}

export function checkNotificationAfterInstall() {
  return new Promise(async (resolve, reject) => {
    notificationService.configure(onRegister, onOpenNotification, onNotification);
    PushNotification.checkPermissions((permissions) => {
      const allowed = permissions.alert;

      if (allowed) {
        AsyncStorage.setItem('hasPushNotifications', String(true));
      }
      return resolve(allowed);
    });
  });
}
