import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';

import { MenuProductCard } from './MenuProductCard';
import { action } from '@storybook/addon-actions';

storiesOf('MenuProductCard', module).add('Example', () => (
  <SafeAreaView>
    <MenuProductCard
      navigation={{ navigate: () => action('route') }}
      id={1}
      currency={'USD'}
      name={'Burger'}
      rating={{ score: 4, score_counter: 2 }}
      logo_url={'logo.jpg'}
      price={14.99}
      likes={3}
      provider_id={12}
      provider_name={'KFC'}
      location={{
        id: 12,
        name: 'Airport',
      }}
      showUserRating={true}
      userRating={5}
      lastRow={true}
    />
  </SafeAreaView>
));
