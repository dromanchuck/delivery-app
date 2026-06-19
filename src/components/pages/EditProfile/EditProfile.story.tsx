import React from 'react';
import styled from 'styled-components';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';
import { action } from '@storybook/addon-actions';
import { Provider } from 'react-redux';

import { store } from 'core';
import { EditProfile } from './EditProfile';

storiesOf('EditProfile', module).add('default', () => (
  <Provider store={store}>
    <Wrapper>
      <EditProfile
        firstName={'John'}
        lastName={'Doe'}
        email={'hello@gmail.com'}
        userImage={''}
        deleteAccount={action('click')}
        navigation={{ navigate: () => action('route') }}
      />
    </Wrapper>
  </Provider>
));

const Wrapper = styled(SafeAreaView)``;
