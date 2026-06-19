import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { action } from '@storybook/addon-actions';
import { SafeAreaView } from 'react-native';
import { text, color, number, select, boolean } from '@storybook/addon-knobs';

import { EIconsNames } from 'atoms';

import { Button } from './Button';

const apple = 'Continue with Apple';
const google = 'Continue with Google';
const facebook = 'Continue with Facebook';
const email = 'Continue with Email';
const guest = 'Guest access without account';

storiesOf('Button', module)
  .add('Apple', () => (
    <SafeAreaView>
      <Button
        onPress={action('Press!')}
        text={apple}
        icon={EIconsNames.Apple}
        backgroundColor={'#FDB12E'}
        color={'#000'}
        borderWidth={2}
        borderColor={'transparent'}
      />
    </SafeAreaView>
  ))
  .add('Google', () => (
    <SafeAreaView>
      <Button
        onPress={action('Press!')}
        text={google}
        icon={EIconsNames.Google}
        backgroundColor={'#FDB12E'}
        color={'#000'}
        borderWidth={2}
        borderColor={'#FDB12E'}
      />
    </SafeAreaView>
  ))
  .add('Facebook', () => (
    <SafeAreaView>
      <Button
        onPress={action('Press!')}
        text={facebook}
        icon={EIconsNames.Facebook}
        color={'#000'}
        borderWidth={2}
        borderColor={'transparent'}
      />
    </SafeAreaView>
  ))
  .add('Email', () => (
    <SafeAreaView>
      <Button
        onPress={action('Press!')}
        text={email}
        backgroundColor={'#241344'}
        color={'#FDB12E'}
        borderWidth={2}
        borderColor={'#FDB12E'}
      />
    </SafeAreaView>
  ))
  .add('Transparent', () => (
    <SafeAreaView>
      <Button
        onPress={action('Press!')}
        text={guest}
        backgroundColor={'transparent'}
        color={'#fff'}
        borderWidth={2}
        borderColor={'transparent'}
      />
    </SafeAreaView>
  ))
  .add('With knobs', () => (
    <SafeAreaView>
      <Button
        onPress={action('Press!')}
        text={text('text', apple)}
        icon={select('icon', EIconsNames, EIconsNames.Email)}
        backgroundColor={color('bgColor', '#241344')}
        color={color('color', '#fff')}
        borderWidth={number('borderWidth', 2)}
        borderColor={select('borderColor', { yellow: '#FDB12E', transparent: 'transparent' }, 'transparent')}
        disabled={boolean('disabled', true)}
      />
    </SafeAreaView>
  ));
