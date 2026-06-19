import React, { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import PushNotification from 'react-native-push-notification';
import AsyncStorage from '@react-native-community/async-storage';
import { openSettings } from 'react-native-permissions';

import { useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';

import { EIconsNames } from 'atoms';
import { initProviders, startPush } from 'core';

import { NotificationModal } from './NotificationModal';
import { ButtonModal } from './ButtonModal';

interface IProps {
  title?: string;
  text?: string;
  icon?: EIconsNames;
  preparationTime?: string;
  children?: ReactNode;
}

export const NotificationModalPushProviders = ({}: IProps) => {
  const { t } = useTranslation('notifications');

  const navigation = useNavigation();
  const dispatch = useDispatch();

  const onPress = () => {
    openSettings();
  };

  const onErrorScreen = () => {
    AsyncStorage.setItem('hasPushNotifications', JSON.stringify(false));
    navigation.goBack();
    dispatch(initProviders());
  };

  const timerId = setInterval(() => {
    PushNotification.checkPermissions(permissions => {
      if (permissions.alert) {
        clearInterval(timerId);
        AsyncStorage.setItem('hasPushNotifications', JSON.stringify(true));
        requestAnimationFrame(() => navigation.navigate('Providers'));
        dispatch(startPush());
        dispatch(initProviders());
      }
    });
    return () => {
      clearInterval(timerId);
    };
  }, 2000);

  return (
    <NotificationModal
      isVisible={true}
      title={t('Push notification')}
      text={t('Would you like to enable push notification?')}
      icon={EIconsNames.pushNotifications}>
      <>
        <ButtonModal isGreen={false} onPress={onErrorScreen} text={t('Not now')} />
        <ButtonModal isGreen={true} onPress={onPress} text={t('Enable')} />
      </>
    </NotificationModal>
  );
};
