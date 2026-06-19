import React from 'react';
import { SafeAreaView, Text } from 'react-native';

import { storiesOf } from '@storybook/react-native';
import { select, boolean } from '@storybook/addon-knobs';

import { CheckBox, CheckBoxType } from './CheckBox';

storiesOf('CheckBox', module).add('Example', () => (
  <SafeAreaView>
    <CheckBox
      type={select('Type', { dot: CheckBoxType.radio, check: CheckBoxType.check }, CheckBoxType.radio)}
      checked={boolean('checked', true)}>
      <Text>Test</Text>
    </CheckBox>
  </SafeAreaView>
));
