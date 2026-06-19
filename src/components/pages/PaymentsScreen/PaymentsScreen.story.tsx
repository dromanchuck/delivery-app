import React from 'react';
import styled from 'styled-components';

import { SafeAreaView } from 'react-native';
import { storiesOf } from '@storybook/react-native';
import { action } from '@storybook/addon-actions';

import { PaymentsScreen } from './PaymentsScreen';
import { Provider } from 'react-redux';

import { store } from 'core';
import { paymentsDataMock } from 'mock';

storiesOf('PaymentsScreen', module).add('default', () => (
  <Provider store={store}>
    <Wrapper>
      <PaymentsScreen
        payments={paymentsDataMock}
        defaultCardId={paymentsDataMock[0].id}
        onClose={action('onClose')}
        onDelete={action('onDelete')}
      />
    </Wrapper>
  </Provider>
));

const Wrapper = styled(SafeAreaView)``;
