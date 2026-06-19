import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';

import { ViewToggle } from './ViewToggle';
import { boolean } from '@storybook/addon-knobs';

storiesOf('ViewToggle', module)
  .add('Grid', () => (
    <SafeAreaView>
      <ViewToggle isActive={boolean('isActive', true)} type="grid" />
    </SafeAreaView>
  ))
  .add('List', () => (
    <SafeAreaView>
      <ViewToggle isActive={boolean('isActive', false)} type="grid" />
    </SafeAreaView>
  ));
