import React from 'react';
import styled from 'styled-components';

import { SafeAreaView } from 'react-native';
import { storiesOf } from '@storybook/react-native';
import { action } from '@storybook/addon-actions';

import { RateOrder } from './RateOrder';
import { Provider } from 'react-redux';

import { store } from 'core';

storiesOf('RateOrder', module).add('default', () => (
  <Provider store={store}>
    <Wrapper>
      <RateOrder navigation={{ navigate: () => action('route') }} />
    </Wrapper>
  </Provider>
));

const Wrapper = styled(SafeAreaView)``;
