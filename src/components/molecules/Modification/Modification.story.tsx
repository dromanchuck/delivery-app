import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';
import { action } from '@storybook/addon-actions';
import { boolean, text, select } from '@storybook/addon-knobs';

import { Modification } from './Modification';
import { CheckBoxType } from 'atoms';

storiesOf('Modification', module).add('Example', () => (
  <SafeAreaView style={{ alignItems: 'center', backgroundColor: 'grey', height: '100%' }}>
    <Modification
      title={text('title', 'Test')}
      description={text('description', 'Test description')}
      onPress={action('Test')}
      checked={boolean('checked', false)}
      type={select('type', { dot: CheckBoxType.radio, check: CheckBoxType.check }, CheckBoxType.radio)}
      price={10}
      currency={'$'}
      isFirst={true}
    />
    <Modification
      title={text('title', 'Test')}
      description={text('description', 'Test description')}
      onPress={action('Test')}
      checked={boolean('checked', false)}
      type={select('type', { dot: CheckBoxType.radio, check: CheckBoxType.check }, CheckBoxType.radio)}
      price={10}
      currency={'$'}
    />
    <Modification
      title={text('title', 'Test')}
      description={text('description', 'Test description')}
      onPress={action('Test')}
      checked={boolean('checked', false)}
      type={select('type', { dot: CheckBoxType.radio, check: CheckBoxType.check }, CheckBoxType.radio)}
      price={10}
      currency={'$'}
      isLast={true}
    />
  </SafeAreaView>
));
