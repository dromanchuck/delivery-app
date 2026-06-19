import React, { ReactNode } from 'react';
import styled from 'styled-components';
import { StyleProp, Text, View, ViewStyle } from 'react-native';
import { useTranslation } from 'react-i18next';
import moment from 'moment-timezone';

import { getFontFamily } from 'services/FontService';
import { IWorkingHoursCurrentInfo, IInfoStopAcceptingOrders } from 'core/types';
import { COLORS } from 'core/constants';

export interface IProps {
  workingHoursCurrentInfo: IWorkingHoursCurrentInfo;
  time_zone: string;
  isOfflineTerminal: boolean;
  infoStopAcceptingOrders: IInfoStopAcceptingOrders;
  color?: string;
  contentContainerStyle?: StyleProp<ViewStyle>;
  children?: ReactNode;
}

interface IStatus {
  isOpen: boolean;
  isOfflineTerminal: boolean;
  ordersStopped: boolean;
}

export const StatusProvider = ({
  workingHoursCurrentInfo,
  time_zone,
  isOfflineTerminal,
  infoStopAcceptingOrders,
  color,
  contentContainerStyle,
  children,
}: IProps) => {
  const { t } = useTranslation('workingHours');
  const mask = 'HH:mm';
  const nowTime = moment.tz(time_zone);
  const currentUserTime = moment().format(mask);
  const localTime = nowTime.format(mask);
  const { isOpen, statusText, statusTime, nameDay, unit } = workingHoursCurrentInfo;
  const is24h = workingHoursCurrentInfo?.is24h;
  const is24hNextDay = workingHoursCurrentInfo?.is24hNextDay;

  const timeZoneAbbr = nowTime.zoneAbbr();
  const isSameTZ = currentUserTime === localTime;
  const currentLocalTime = isSameTZ ? (isOpen ? t('Open') : t('Closed')) : localTime;

  const statusStopAcceptingOrders = {
    CLOSED: t('Temporarily closed, come back later'),
  };

  const { ordersStopped } = infoStopAcceptingOrders;

  const status = !ordersStopped
    ? `${currentLocalTime}${!isSameTZ ? ` (${timeZoneAbbr})` : ''}`
    : statusStopAcceptingOrders.CLOSED;

  return (
    <Container style={contentContainerStyle}>
      <Status isOpen={isOpen} isOfflineTerminal={isOfflineTerminal} ordersStopped={ordersStopped}>
        {status}
      </Status>

      {!ordersStopped && (
        <>
          <StatusAction color={color}>
            {is24h && is24hNextDay
              ? t('All day')
              : `${t(statusText)} ${statusTime} ${t(unit)} ${t(nameDay?.toUpperCase())}`}
          </StatusAction>
        </>
      )}
      {children}
    </Container>
  );
};

const getColor = (isOfflineTerminal: boolean, isOpen: boolean, ordersStopped: boolean) => {
  if (ordersStopped) {
    return {
      color: COLORS.eggWhite,
      background: COLORS.tabasco,
    };
  }

  if (isOfflineTerminal && isOpen) {
    return {
      color: COLORS.charcoal,
      background: COLORS.saffron,
    };
  }

  return isOpen
    ? {
        color: COLORS.eggWhite,
        background: COLORS.green,
      }
    : {
        color: COLORS.eggWhite,
        background: COLORS.tabasco,
      };
};

const Container = styled(View)`
  flex-direction: row;
  align-items: center;
`;

const Status = styled(Text)<IStatus>`
  font-size: 12;
  color: ${({ isOpen, isOfflineTerminal, ordersStopped }) => getColor(isOfflineTerminal, isOpen, ordersStopped).color};
  font-family: ${getFontFamily('WorkSans')};
  line-height: 16px;
  text-transform: uppercase;
  padding: 4px 12px;
  background: ${({ isOpen, isOfflineTerminal, ordersStopped }) =>
    getColor(isOfflineTerminal, isOpen, ordersStopped).background};
`;

const StatusAction = styled(Text)<{ color?: string }>`
  font-family: ${getFontFamily('Alegreya')};
  color: ${({ color }) => (color ? color : COLORS.eggWhite)};
  font-size: 16px;
  line-height: 24px;
  margin-left: 16;
`;
