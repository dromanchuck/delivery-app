import React from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import styled from 'styled-components';

export const SoldOutOverlay = () => {
  const { t } = useTranslation('productCard');

  return (
    <>
      <Gradient start={{ x: 0.0, y: 0 }} end={{ x: 0, y: 1 }} colors={['#B2B2B2', '#B2B2B2']} />
      <NotAvailableBox>
        <NotAvailable>
          <Price>{t('Not available')}</Price>
        </NotAvailable>
      </NotAvailableBox>
    </>
  );
};

const Gradient = styled(LinearGradient)`
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  opacity: 0.3;
  border-radius: 6px;
`;

const NotAvailable = styled(View)`
  border-radius: 12px;
  padding: 0 8px;
  background: #f1f1f1;
  height: 20px;
  margin: auto;
`;

const NotAvailableBox = styled(View)`
  position: absolute;
  height: 20px;
  top: 40%;
  width: 100%;
`;

const Price = styled(Text)`
  font-weight: 500;
  font-size: 12px;
  line-height: 20px;
  color: #b2b2b2;
`;
