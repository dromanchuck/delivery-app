import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView, Text } from 'react-native';

import { SocialButton } from './SocialButton';

storiesOf('SocialButton', module).add('default', () => (
  <SafeAreaView>
    <SocialButton backgroundColor={'lightblue'} width={56} height={56}>
      <Text>F</Text>
    </SocialButton>
  </SafeAreaView>
));
