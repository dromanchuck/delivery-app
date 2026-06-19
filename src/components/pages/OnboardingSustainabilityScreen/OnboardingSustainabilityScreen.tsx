import React, { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/core';

import { Button, EButtonTheme } from 'atoms';
import { onboardingSustainability } from 'assets/img';
import { Onboarding } from 'organisms/Onboarding/Onboarding';

export const OnboardingSustainabilityScreen = () => {
  const { t } = useTranslation('onboarding');

  const { navigate } = useNavigation();

  const onPress = useCallback(() => {
    navigate('OnboardingFairnessScreen');
  }, [navigate]);

  return (
    <Onboarding
      icon={onboardingSustainability}
      heading={t('Bye, bye plastic waste!')}
      text={t('DESCRIPTION_SUSTAINABILITY')}
      activeIndicator={0}
      maxCountIndicators={3}>
      <Button text={t('Next')} theme={EButtonTheme.black} onPress={onPress} />
    </Onboarding>
  );
};
