import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';

import { Tags } from './Tags';

storiesOf('Tags', module).add('Example', () => (
  <SafeAreaView>
    <Tags score={4} scoreCounter={1} likes={22} preparationTime={'10'} />
  </SafeAreaView>
));
