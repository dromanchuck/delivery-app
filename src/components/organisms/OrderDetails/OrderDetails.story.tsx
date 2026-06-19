import React from 'react';
import styled from 'styled-components';
import { View } from 'react-native';

import { storiesOf } from '@storybook/react-native';
import { action } from '@storybook/addon-actions';

import { OrderDetails } from './OrderDetails';

const products = [
  { productId: 1, productName: 'Chese burger', currency: 'USD', price: 10, count: 10, imageUrl: '' },
  { productId: 2, productName: 'Hamburger', currency: 'USD', price: 10, count: 10, imageUrl: '' },
  { productId: 3, productName: 'Big Mac', currency: 'USD', price: 10, count: 10, imageUrl: '' },
];

storiesOf('OrderDetails', module).add('Example', () => (
  <>
    <Wrapper />
    <OrderDetails
      providerName={'McDonalds'}
      products={products}
      totalSum={100}
      includedVat={10}
      currency={'USD'}
      cancelOrder={action('cancelOrder')}
    />
  </>
));

const Wrapper = styled(View)`
  background: black;
  width: 100%;
  height: 100%;
`;
