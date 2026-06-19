import React from 'react';

import { storiesOf } from '@storybook/react-native';
import { action } from '@storybook/addon-actions';
import { boolean } from '@storybook/addon-knobs';

import { BottomIndicator } from './BottomIndicator';

storiesOf('BottomIndicator', module).add('Example', () => (
  <BottomIndicator
    leftText={'text'}
    rightText={'text'}
    title={'test'}
    onPress={action('onPress')}
    isVisible={boolean('isVisible', false)}
  />
));
