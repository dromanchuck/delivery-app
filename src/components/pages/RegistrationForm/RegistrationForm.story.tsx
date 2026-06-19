import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { NavigationNativeContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { action } from '@storybook/addon-actions';

import { RegistrationForm } from './RegistrationForm';

const { Navigator, Screen } = createStackNavigator();

storiesOf('RegistrationForm', module).add('default', () => (
  <NavigationNativeContainer>
    <Navigator>
      <Screen name="RegistrationForm">
        {props => (
          <RegistrationForm
            {...props}
            sendRegistrationData={action('Send!')}
            route={{ params: { email: 'test@mail.ru' } }}
          />
        )}
      </Screen>
    </Navigator>
  </NavigationNativeContainer>
));
