import React from 'react';
import { SafeAreaView } from 'react-native';
import { storiesOf } from '@storybook/react-native';

import { FoundProvidersList } from './FoundProvidersList';
import { foundProviders } from 'mock';

storiesOf('FoundProvidersList', module).add('Example', () => (
  <SafeAreaView>
    <FoundProvidersList providers={foundProviders as any} />
  </SafeAreaView>
));
