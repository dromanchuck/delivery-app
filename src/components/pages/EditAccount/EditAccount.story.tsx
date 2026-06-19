import React from 'react';
import styled from 'styled-components';

import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';
import { action } from '@storybook/addon-actions';

import { EditAccount } from './EditAccount';

storiesOf('EditAccount', module).add('default', () => (
  <Wrapper>
    <EditAccount
      firstName={'John'}
      lastName={'Doe'}
      userImage={''}
      changePhoto={action('click')}
      navigation={{ navigate: () => action('route') }}
    />
  </Wrapper>
));

const Wrapper = styled(SafeAreaView)``;
