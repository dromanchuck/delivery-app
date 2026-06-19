import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView, View } from 'react-native';
import styled from 'styled-components';

import { action } from '@storybook/addon-actions';

import { ProviderLocation } from './ProviderLocation';

storiesOf('ProviderLocation', module).add('Example', () => (
  <SafeWrapper>
    <Wrapper>
      <ProviderLocation
        mapImgUrl={'test'}
        providerName={'Test'}
        locationName={'location'}
        terminalName={'terminal'}
        onPress={action('onPress')}
      />
    </Wrapper>
  </SafeWrapper>
));

const Wrapper = styled(View)`
  align-items: center;
  height: 100%;
`;

const SafeWrapper = styled(SafeAreaView)`
  background: #f2f2f2;
`;
