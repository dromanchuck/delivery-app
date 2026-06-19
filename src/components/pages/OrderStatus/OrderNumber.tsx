import React from 'react';
import styled from 'styled-components';
import { View, Text } from 'react-native';

import { COLORS } from 'core/constants';
import { Icon, EIconsNames } from 'atoms';
import { getFontFamily } from 'services/FontService';
import { useTranslation } from 'react-i18next';

interface IProps {
  pickUpNumber: string;
  isDelivery: boolean;
}

export const OrderNumber = ({ pickUpNumber, isDelivery }: IProps) => {
  const { t } = useTranslation('orderStatus');

  return (
    <Wrapper>
      <Icon name={isDelivery ? EIconsNames.orderStatusDelivery : EIconsNames.orderStatus} width={148} height={151} />
      <OrderNumberText>#{pickUpNumber}</OrderNumberText>
      <OrderText>{t('Your order number')}</OrderText>
    </Wrapper>
  );
};

const Wrapper = styled(View)`
  height: 281;
  background: ${COLORS.tabasco};
  width: 100%;
  align-items: center;
  justify-content: center;
`;

const OrderText = styled(Text)`
  color: ${COLORS.tabascoDark};
  font-family: ${getFontFamily('AlegreyaSans')};
  font-size: 18px;
  line-height: 20px;
`;

const OrderNumberText = styled(Text)`
  font-size: 36px;
  line-height: 48px;
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('WorkSans', 700)};
`;
