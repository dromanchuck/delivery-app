import React from 'react';

import { storiesOf } from '@storybook/react-native';
import { boolean } from '@storybook/addon-knobs';
import { action } from '@storybook/addon-actions';

import { PaymentMethods } from './PaymentMethods';

storiesOf(' PaymentMethods', module).add('Example', () => (
  <PaymentMethods
    paymentMethods={[
      { lastFour: '1234', brand: 'visa', id: 'test' },
      { lastFour: '4321', brand: 'visa', id: 'test' },
      { lastFour: '1254', brand: 'visa', id: 'test' },
    ]}
    isVisible={boolean('isActive', false)}
    onClose={action('onClose')}
    addNewCard={action('addNewCard')}
  />
));
