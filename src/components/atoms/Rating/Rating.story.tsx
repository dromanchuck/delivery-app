import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';

import { Rating } from './Rating';
import { action } from '@storybook/addon-actions';

storiesOf('Rating', module).add('default', () => (
  <SafeAreaView>
    <Rating starWidth={24} starHeight={24} rating={3} onPress={action('Click')} />
  </SafeAreaView>
));
