import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';

import { ProductOptions } from './ProductOptions';
import { action } from '@storybook/addon-actions';

storiesOf('ProductOptions', module).add('default', () => (
  <SafeAreaView>
    <ProductOptions productName={'Cheese Burger'} price={14.95} />
  </SafeAreaView>
));
