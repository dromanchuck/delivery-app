import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';

import { SmallButton } from './SmallButton';
import { action } from '@storybook/addon-actions';

storiesOf('SmallButton', module)
  .add('active', () => (
    <SafeAreaView>
      <SmallButton text={'Default'} defaultActive={true} width={60} onPress={action('Press')} />
    </SafeAreaView>
  ))
  .add('disabled', () => (
    <SafeAreaView>
      <SmallButton text={'Set as default'} defaultActive={false} width={96} onPress={action('Press')} />
    </SafeAreaView>
  ));
