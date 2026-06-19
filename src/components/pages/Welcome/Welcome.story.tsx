import React from 'react';

import { storiesOf } from '@storybook/react-native';

import { Welcome } from './Welcome';
import { NavigationNativeContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const { Navigator, Screen } = createStackNavigator();

storiesOf('Welcome', module).add('default', () => (
  <NavigationNativeContainer>
    <Navigator>
      <Screen component={Welcome} name="Welcome" />
    </Navigator>
  </NavigationNativeContainer>
));
