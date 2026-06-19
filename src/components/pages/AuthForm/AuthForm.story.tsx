import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { NavigationNativeContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { action } from '@storybook/addon-actions';

import { AuthForm } from './AuthForm';

const { Navigator, Screen } = createStackNavigator();

storiesOf('AuthForm', module).add('default', () => (
  <NavigationNativeContainer>
    <Navigator>
      <Screen
        component={props => (
          <AuthForm
            {...props}
            firstName={'John'}
            lastName={'Doe'}
            email={'test@mail.com'}
            imageUrl={''}
            onSubmitAuthAction={action('Press')}
          />
        )}
        name={'AuthForm'}
      />
    </Navigator>
  </NavigationNativeContainer>
));
