import React from 'react';
import styled from 'styled-components';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { CartField } from 'molecules';
import { Icon, EIconsNames } from 'atoms';
import { COLORS } from 'core/constants';

export const DisposableBagsField = () => {
  const { t } = useTranslation('orderStatus');

  return (
    <DisposableBags>
      <CartField
        title={t('Awesome! You skipped disposable bags')}
        subtitle={t('You are helping to save the environment')}
        rightChild={<View />}>
        <Icon name={EIconsNames.noCutlery} width={24} height={24} />
      </CartField>
    </DisposableBags>
  );
};

const DisposableBags = styled(View)`
  background: ${COLORS.lightGray};
  padding-top: 2;
  padding-bottom: 3;
  margin-bottom: -1;
`;
