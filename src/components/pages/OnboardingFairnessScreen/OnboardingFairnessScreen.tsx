import React from 'react';
import { useTranslation } from 'react-i18next';

import { Button, EButtonTheme } from 'atoms';

import { onboardingFairness } from 'assets/img';
import { Onboarding } from 'organisms/Onboarding/Onboarding';
import { useNavigation } from '@react-navigation/core';

export const OnboardingFairnessScreen = () => {
  const { t } = useTranslation('onboarding');

  const { navigate } = useNavigation();

  return (
    <Onboarding
      icon={onboardingFairness}
      heading={t('Fairness and Respect')}
      text={t('DESCRIPTION_FAIRNESS')}
      activeIndicator={1}
      maxCountIndicators={3}>
      <Button
        text={t('Next')}
        theme={EButtonTheme.black}
        onPress={() => {
          navigate('EnableGpsScreen');
        }}
      />
    </Onboarding>
  );
};
