import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';

import { MenuOrderRow } from './MenuOrderRow';
import { action } from '@storybook/addon-actions';

storiesOf('MenuOrderRow', module).add('Example', () => (
  <SafeAreaView>
    <MenuOrderRow navigation={{ navigate: () => action('route') }} />
  </SafeAreaView>
));
