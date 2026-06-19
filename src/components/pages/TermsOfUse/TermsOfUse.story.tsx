import React from 'react';
import { NavigationNativeContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import { storiesOf } from '@storybook/react-native';

import { TermsOfUse } from './TermsOfUse';

const { Navigator, Screen } = createStackNavigator();

storiesOf('TermsOfUse', module).add('Example', () => (
  <NavigationNativeContainer>
    <Navigator>
      <Screen name="TermsOfUse">{props => <TermsOfUse {...props} />}</Screen>
    </Navigator>
  </NavigationNativeContainer>
));
