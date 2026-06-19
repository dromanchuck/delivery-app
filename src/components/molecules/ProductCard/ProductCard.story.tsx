import React from 'react';
import { SafeAreaView } from 'react-native';

import { storiesOf } from '@storybook/react-native';
import { boolean } from '@storybook/addon-knobs';
import { action } from '@storybook/addon-actions';

import { ProductCard } from './ProductCard';

storiesOf('Product', module).add('default', () => (
  <SafeAreaView>
    <ProductCard
      {...product}
      isShort={boolean('isShort', true)}
      providerId={0}
      categoryName="Test"
      preparationTime={'00:00'}
      navigation={() => action('Navigate')}
    />
  </SafeAreaView>
));

const product = {
  name: 'Premium Kebab',
  price: 14.95,
  preparation: 10,
  imageUrl: '',
  score: 10,
  scoreCounter: 10,
  id: 0,
  likes: 0,
};
