import React from 'react';
import styled from 'styled-components';

import { SafeAreaView } from 'react-native';
import { storiesOf } from '@storybook/react-native';
import { action } from '@storybook/addon-actions';

import { OrderHistory } from './OrderHistory';

storiesOf('OrderHistory', module).add('default', () => (
  <Wrapper>
    <OrderHistory navigation={{ navigate: () => action('route') }} />
  </Wrapper>
));

const Wrapper = styled(SafeAreaView)``;
