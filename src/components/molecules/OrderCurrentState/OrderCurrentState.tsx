import React from 'react';
import styled from 'styled-components';

import { View, Text } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Icon, EIconsNames } from 'atoms';
import { PreparationStatuses } from 'core/types';
import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

const statusIconName = {
  [PreparationStatuses.NEW]: EIconsNames.statusNew,
  [PreparationStatuses.DRAFT]: EIconsNames.statusNew,
  [PreparationStatuses.PREPARING]: EIconsNames.statusPreparation,
  [PreparationStatuses.FINISHED]: EIconsNames.statusPrepared,
  [PreparationStatuses.DELIVERED]: EIconsNames.pickupReady,
  [PreparationStatuses.CANCELED_BY_CUSTOMER]: EIconsNames.statusCancelled,
  [PreparationStatuses.ACCEPTED]: EIconsNames.statusAccepted,
  [PreparationStatuses.ABANDONED]: EIconsNames.statusAbandoned,
  [PreparationStatuses.DECLINED]: EIconsNames.statusCancelled,
  [PreparationStatuses.PICKED_UP]: EIconsNames.statusPickedUp,
  [PreparationStatuses.EXPIRED]: EIconsNames.statusCancelled,
  [PreparationStatuses.DELIVERY_FINISHED]: EIconsNames.statusDeliveryFinished,
  [PreparationStatuses.IN_DELIVERY]: EIconsNames.statusDelivery,
  [PreparationStatuses.DINE_IN]: EIconsNames.statusDineIn,
  [PreparationStatuses.DINE_IN_FINISHED]: EIconsNames.statusDineIn,
};

interface IProps {
  preparationStatus: PreparationStatuses;
  type: string;
}

export const OrderCurrentState = ({ preparationStatus, type }: IProps) => {
  const { t } = useTranslation('orderCurrentState');

  const status =
    type === 'DELIVERY'
      ? preparationStatus === PreparationStatuses.FINISHED
        ? PreparationStatuses.IN_DELIVERY
        : preparationStatus === PreparationStatuses.PICKED_UP
        ? PreparationStatuses.DELIVERY_FINISHED
        : preparationStatus
      : type === 'DINE_IN'
      ? preparationStatus === PreparationStatuses.FINISHED
        ? PreparationStatuses.DINE_IN
        : preparationStatus === PreparationStatuses.PICKED_UP
        ? PreparationStatuses.DINE_IN_FINISHED
        : preparationStatus
      : preparationStatus;

  return (
    <Wrapper>
      <StatusIcon status={status} />
      <TextWrapper>
        <Title>{t('Current state')}</Title>
        <Message>{t(status)}</Message>
      </TextWrapper>
    </Wrapper>
  );
};

const StatusIcon = ({ status }: { status: PreparationStatuses }) => {
  const iconName: EIconsNames = statusIconName[status];
  return iconName ? <Icon name={iconName} /> : null;
};

const Wrapper = styled(View)`
  width: 100%;
  flex-direction: row;
  align-items: center;
`;

const TextWrapper = styled(View)`
  margin-left: 20;
`;

const Title = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  color: ${COLORS.charcoalLight};
  margin-bottom: 2;
  font-size: 14px;
  line-height: 20px;
`;

const Message = styled(Text)`
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  padding-right: 25px;
`;
