import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';

import { Icon, EIconsNames } from './Icon';

storiesOf('Icon', module)
  .add('apple', () => (
    <SafeAreaView>
      <Icon name={EIconsNames.Apple} />
    </SafeAreaView>
  ))
  .add('facebook', () => (
    <SafeAreaView>
      <Icon name={EIconsNames.Facebook} />
    </SafeAreaView>
  ))
  .add('google', () => (
    <SafeAreaView>
      <Icon name={EIconsNames.Google} />
    </SafeAreaView>
  ))
  .add('email', () => (
    <SafeAreaView>
      <Icon name={EIconsNames.Email} />
    </SafeAreaView>
  ))

  .add('timer', () => (
    <SafeAreaView style={{ backgroundColor: 'black' }}>
      <Icon width={100} height={100} />
    </SafeAreaView>
  ));
