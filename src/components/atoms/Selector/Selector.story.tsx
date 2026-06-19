import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';

import { Selector } from './Selector';
import { action } from '@storybook/addon-actions';

storiesOf('Select', module)
  .add('default', () => (
    <SafeAreaView>
      <Selector text={'5 min.'} onPress={action('Press')} icon={'star'} />
    </SafeAreaView>
  ))
  .add('Selected', () => (
    <SafeAreaView>
      <Selector text={'All'} selected={true} onPress={action('Press')} icon={'star'} />
    </SafeAreaView>
  ));
