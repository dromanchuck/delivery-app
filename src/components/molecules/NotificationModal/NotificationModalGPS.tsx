import React, { ReactNode, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Geolocation from 'react-native-geolocation-service';
import { openSettings } from 'react-native-permissions';
import { useDispatch } from 'react-redux';

import { EIconsNames } from 'atoms';
import { NotificationModal } from './NotificationModal';
import { navigate } from 'services/NavigationService';
import { getUserLocationSuccess, initProviders } from 'core/reducers';
import { isIOS } from 'services/PlatformService';
import { setGPSAfterInfoScreen } from 'core/reducers/MapReducer';
import { ButtonModal } from './ButtonModal';

interface IProps {
  title?: string;
  text?: string;
  icon?: EIconsNames;
  preparationTime?: string;
  children?: ReactNode;
}

export const NotificationModalGPS = ({}: IProps) => {
  const { t } = useTranslation('notifications');
  const dispatch = useDispatch();

  const onPress = () => {
    openSettings();
  };

  const onErrorScreen = () => {
    dispatch(getUserLocationSuccess({ latitude: 0, longitude: 0 }));
    dispatch(setGPSAfterInfoScreen(false));

    requestAnimationFrame(() => {
      navigate('SearchMap');
    });
  };

  useEffect(() => {
    const timerId = setInterval(
      () => {
        Geolocation.getCurrentPosition(
          () => {
            dispatch(setGPSAfterInfoScreen(true));
            clearInterval(timerId);
            navigate('SearchMap');
            dispatch(initProviders());
          },
          () => {},
        );
      },
      isIOS ? 2000 : 100,
    );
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
