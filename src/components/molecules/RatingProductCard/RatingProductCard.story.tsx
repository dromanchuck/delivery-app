import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';

import { RatingProductCard } from './RatingProductCard';
import { action } from '@storybook/addon-actions';

storiesOf('RatingProductCard', module).add('default', () => (
  <SafeAreaView>
    <RatingProductCard name={'Cheese Burger'} lastRow={true} logoUrl={'url'} rating={3} onRatePress={action('press')} />
  </SafeAreaView>
));
