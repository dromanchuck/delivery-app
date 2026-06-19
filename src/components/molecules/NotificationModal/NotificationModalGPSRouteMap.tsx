import React, { ReactNode, useEffect, useState } from 'react';
import styled from 'styled-components';
import { Text, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import Geolocation from 'react-native-geolocation-service';
import { openSettings } from 'react-native-permissions';

import { getFontFamily } from 'services/FontService';
import { Icon, EIconsNames } from 'atoms';
import { NotificationModal } from './NotificationModal';
import { useDispatch } from 'react-redux';
import { StackNavigationProp } from '@react-navigation/stack';
import { ButtonModal } from './ButtonModal';

interface IButton {
  hasBorder: boolean;
}

interface IProps {
  navigation: StackNavigationProp<{}>;
}

export const NotificationModalGPSRouteMap = ({ navigation }: IProps) => {
  const { t } = useTranslation('notifications');

  const onPress = () => {
    openSettings();
  };

  const onErrorScreen = () => {
    navigation.goBack();
  };

  const dispatch = useDispatch();
  useEffect(() => {
    const timerId = setInterval(() => {
      Geolocation.getCurrentPosition(
        () => {
          clearInterval(timerId);
          navigation.goBack();
        },
        () => {},
      );
    }, 2000);
    return () => {
      clearInterval(timerId);
    };
  }, [dispatch]);

  return (
    <NotificationModal
      isVisible={true}
      title={t('GPS is not enabled')}
      text={t('Allow map to access this device location?')}
      icon={EIconsNames.gpsNotifications}>
      <>
        <ButtonModal isGreen={false} onPress={onErrorScreen} text={t('Not now')} />
        <ButtonModal isGreen={true} onPress={onPress} text={t('Enable')} />
      </>
    </NotificationModal>
  );
};
