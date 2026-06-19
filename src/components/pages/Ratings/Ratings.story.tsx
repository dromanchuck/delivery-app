import React from 'react';
import styled from 'styled-components';

import { SafeAreaView } from 'react-native';
import { storiesOf } from '@storybook/react-native';
import { action } from '@storybook/addon-actions';

import { Ratings } from './Ratings';

storiesOf('Ratings', module).add('default', () => (
  <Wrapper>
    <Ratings navigation={{ navigate: () => action('route') }} />
  </Wrapper>
));

const Wrapper = styled(SafeAreaView)``;
