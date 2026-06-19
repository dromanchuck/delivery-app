import React from 'react';
import { SafeAreaView } from 'react-native';

import { storiesOf } from '@storybook/react-native';
import { action } from '@storybook/addon-actions';

import { CartPickUpField } from './CartPickUpField';
import { PickUpStatus } from 'core';

storiesOf(' CartPickUpField', module).add('Example', () => (
  <SafeAreaView style={{ marginTop: 10 }}>
    <CartPickUpField status={PickUpStatus.at} time={'00:00'} onChangeTimeHandler={action('onChangeTimeHandler')} />
  </SafeAreaView>
));
