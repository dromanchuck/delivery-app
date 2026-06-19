import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';

import { Tabs } from './Tabs';

storiesOf('Tabs', module).add('Example', () => (
  <SafeAreaView>
    <Tabs buttons={['in', 'at']} selectedIndex={0} />
  </SafeAreaView>
));
