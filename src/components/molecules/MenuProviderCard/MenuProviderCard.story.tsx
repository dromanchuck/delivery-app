import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';

import { MenuProviderCard } from './MenuProviderCard';
import { action } from '@storybook/addon-actions';

storiesOf('MenuProviderCard', module).add('Example', () => (
  <SafeAreaView>
    <MenuProviderCard navigation={{ navigate: () => action('route') }} />
  </SafeAreaView>
));
