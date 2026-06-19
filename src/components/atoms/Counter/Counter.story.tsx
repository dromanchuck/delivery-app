import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';

import { Counter } from './Counter';
import { action } from '@storybook/addon-actions';

storiesOf('CartCounter', module).add('Example', () => (
  <SafeAreaView>
    <Counter quantity={10} decrementScore={() => action('Decrement')} incrementScore={() => action('Increment')} />
  </SafeAreaView>
));
