import React from 'react';
import styled from 'styled-components';

import { SafeAreaView } from 'react-native';
import { storiesOf } from '@storybook/react-native';
import { action } from '@storybook/addon-actions';

import { Favorites } from './Favorites';
import { Provider } from 'react-redux';
import { store } from 'core';

storiesOf('Favorites', module).add('default', () => (
  <Provider store={store}>
    <Wrapper>
      <Favorites navigation={{ navigate: () => action('route') }} />
    </Wrapper>
  </Provider>
));

const Wrapper = styled(SafeAreaView)``;
