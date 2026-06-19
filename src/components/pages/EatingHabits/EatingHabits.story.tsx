import React from 'react';
import styled from 'styled-components';

import { SafeAreaView } from 'react-native';
import { storiesOf } from '@storybook/react-native';
import { action } from '@storybook/addon-actions';
import { Provider } from 'react-redux';

import { habitsDataMock } from 'mock';
import { store } from 'core';

import { EatingHabits } from './EatingHabits';

storiesOf('EatingHabits', module).add('default', () => (
  <Provider store={store}>
    <Wrapper>
      <EatingHabits navigation={{ navigate: () => action('route') }} habitsData={habitsDataMock} />
    </Wrapper>
  </Provider>
));

const Wrapper = styled(SafeAreaView)``;
