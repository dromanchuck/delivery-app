import React from 'react';
import styled from 'styled-components';

import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';

import { ChangePassword } from './ChangePassword';

storiesOf('ChangePassword', module).add('default', () => (
  <Wrapper>
    <ChangePassword navigation={{ navigate: () => action('route') }} applyChangePassword={action('Apply New Pass')} />
  </Wrapper>
));

const Wrapper = styled(SafeAreaView)``;
