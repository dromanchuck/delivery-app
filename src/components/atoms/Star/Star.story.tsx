import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';

import { action } from '@storybook/addon-actions';

import { Star } from './Star';

storiesOf('Star', module).add('default', () => (
  <SafeAreaView>
    <Star fill={'#FDB12E'} width={25} height={25} onPress={action('tap')} />
  </SafeAreaView>
));
