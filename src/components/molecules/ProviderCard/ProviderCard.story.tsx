import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';
import { action } from '@storybook/addon-actions';

import { ProviderCard } from './ProviderCard';

storiesOf('ProviderCard', module).add('Example', () => (
  <SafeAreaView style={{ marginTop: 100, marginLeft: 40 }}>
    <ProviderCard
      backgroundImage={''}
      closing_on={'20:00'}
      opening_on={'06:00'}
      address={'Gate C, E221'}
      name="Test"
      likes={100}
      score={10}
      scoreCounter={10}
      preparationTime={'00:05'}
      categories={['Burgers', 'Fastfood']}
      id={0}
      addToFavorites={action('Add')}
    />
  </SafeAreaView>
));
