import React from 'react';
import styled from 'styled-components';
import { useDispatch } from 'react-redux';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Button, EButtonTheme } from 'atoms';
import { gpsPermissionAction, withoutGPSAction } from 'core/reducers/MapReducer';
import { onboardingGPS } from 'assets/img';
import { Onboarding } from 'organisms/Onboarding/Onboarding';

export const EnableGpsScreen = () => {
  const { t } = useTranslation('enableGpsScreen');

  const dispatch = useDispatch();

  const goNext = () => {
    dispatch(withoutGPSAction());
  };

  const givePermissions = () => {
    dispatch(gpsPermissionAction());
  };

  const renderButtons = (
    <>
      <Button text={t('LATER')} theme={EButtonTheme.border} onPress={goNext} />
      <Box>
        <Button text={t('Give permission')} theme={EButtonTheme.black} onPress={givePermissions} />
      </Box>
    </>
  );

  return (
    <Onboarding
      icon={onboardingGPS}
      heading={t('Explore your area')}
      text={t('DESCRIPTION')}
      activeIndicator={2}
      maxCountIndicators={3}>
      {renderButtons}
    </Onboarding>
  );
};

const Box = styled(View)`
  margin-top: 20px;
`;
