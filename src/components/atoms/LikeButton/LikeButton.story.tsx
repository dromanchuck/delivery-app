import React from 'react';
import { View } from 'react-native';
import styled from 'styled-components';

import { storiesOf } from '@storybook/react-native';

import { boolean } from '@storybook/addon-knobs';

import { LikeButton } from './LikeButton';

storiesOf('LikeButton', module).add('Example', () => (
  <Wrapper>
    <LikeButton isLiked={boolean('isLiked', false)} />
  </Wrapper>
));

const Wrapper = styled(View)`
  padding-top: 100px;
  height: 100%;
  background: #352356;
`;
