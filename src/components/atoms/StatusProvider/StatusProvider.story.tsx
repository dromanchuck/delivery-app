import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';

import { StatusProvider } from './StatusProvider';
import { foundProviders } from 'mock';

const week = [
  {
    day: 'MONDAY',
    opening_on: '20:30',
    closing_on: '21:00',
    status: { isOpen: true, nextAction: 'open 3', statusText: 'Open' },
  },
  {
    day: 'TUESDAY',
    opening_on: '00:00',
    closing_on: '00:00',
  },
  {
    day: 'WEDNESDAY',
    opening_on: '08:00',
    closing_on: '20:00',
  },
  {
    day: 'THURSDAY',
    opening_on: '04:00',
    closing_on: '20:00',
  },
];

storiesOf('StatusProvider', module).add('Example', () => (
  <SafeAreaView>{/* <StatusProvider workingHours={week[0]} /> */}</SafeAreaView>
));
