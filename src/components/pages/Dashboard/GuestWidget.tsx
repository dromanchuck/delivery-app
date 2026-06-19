import React, { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/core';

import { widgetGuest } from 'assets/img';
import { COLORS } from 'core/constants';
import { SCREENS } from 'navigation';
import { Button } from 'atoms';

import { WidgetComponent } from './Widget';

export const GuestWidget = () => {
  const { t } = useTranslation('dashboard');
  const navigation = useNavigation();

  const goToLogin = useCallback(() => {
    navigation.navigate(SCREENS.Welcome);
  }, [navigation]);

  return (
    <WidgetComponent
      image={widgetGuest}
      title={t('For a better world')}
      description={t('Guest description')}
      color={COLORS.eggWhite}
      unit={''}
      value={' '}
      fullWidthImage={false}>
      <Button text={t('Login/Register')} onPress={goToLogin} />
    </WidgetComponent>
  );
};
