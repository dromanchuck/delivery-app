import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView, Text } from 'react-native';

import { ModificationAccordion } from './ModificationAccordion';

storiesOf('ModificationAccordion', module).add('Example', () => (
  <SafeAreaView>
    <ModificationAccordion index={1} title={'Test'} isExtraAdded={false} message={'Message'}>
      <Text>Test</Text>
      <Text>Test</Text>
      <Text>Test</Text>
      <Text>Test</Text>
    </ModificationAccordion>
  </SafeAreaView>
));
