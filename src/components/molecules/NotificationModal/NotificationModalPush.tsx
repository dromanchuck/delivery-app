import React, { ReactNode, useEffect, useState } from 'react';
import styled from 'styled-components';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import PushNotification from 'react-native-push-notification';

import { getFontFamily } from 'services/FontService';
import { Icon, EIconsNames } from 'atoms';
import { NotificationModal } from './NotificationModal';
import { openSettings } from 'react-native-permissions';
import { navigate } from 'services/NavigationService';
import { ButtonModal } from './ButtonModal';
import AsyncStorage from '@react-native-community/async-storage';

interface IButton {
  isGreen: boolean;
}

interface IProps {
  title?: string;
  text?: string;
  icon?: EIconsNames;
  preparationTime?: string;
  children?: ReactNode;
}

export const NotificationModalPush = ({}: IProps) => {
  const { t } = useTranslation('notifications');

  const onPress = () => {
    openSettings();
  };

  const onErrorScreen = () => {
    navigate('Settings', { isPushOn: false });
  };

  const timerId = setInterval(() => {
    PushNotification.checkPermissions(permissions => {
      if (permissions.alert) {
        clearInterval(timerId);
        navigate('Settings', { isPushOn: true });
        AsyncStorage.setItem('hasPushNotifications', String(true));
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
