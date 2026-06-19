import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';
import { select } from '@storybook/addon-knobs';

import { OrderCurrentState } from './OrderCurrentState';
import { PreparationStatuses } from 'core/types';

storiesOf('OrderCurrentState', module).add('Example', () => (
  <SafeAreaView>
    <OrderCurrentState
      preparationStatus={select(
        'pickUpStatus',
        {
          inPreparation: PreparationStatuses.PREPARING,
          ready: PreparationStatuses.FINISHED,
        },
        PreparationStatuses.FINISHED,
      )}
    />
  </SafeAreaView>
));
