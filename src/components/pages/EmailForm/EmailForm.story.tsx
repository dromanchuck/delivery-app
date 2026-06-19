import React from 'react';

import { storiesOf } from '@storybook/react-native';

import { EmailForm } from './EmailForm';
import { NavigationNativeContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { action } from '@storybook/addon-actions';

const { Navigator, Screen } = createStackNavigator();

storiesOf('EmailForm', module).add('Example', () => (
  <NavigationNativeContainer>
    <Navigator>
      <Screen name="EmailForm">
        {props => <EmailForm {...props} sendEmail={action('sendEmail!')} getGuestToken={action('getGuestToken')} />}
      </Screen>
    </Navigator>
  </NavigationNativeContainer>
));
