import React from 'react';
import styled from 'styled-components';

import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';

import { LanguageMenu } from './LanguageMenu';
import { action } from '@storybook/addon-actions';

storiesOf('LanguageMenu', module).add('default', () => (
  <Wrapper>
    <LanguageMenu isVisible={true} onClose={action('tap')} languages={['english', 'deutsch']} />
  </Wrapper>
));

const Wrapper = styled(SafeAreaView)``;
