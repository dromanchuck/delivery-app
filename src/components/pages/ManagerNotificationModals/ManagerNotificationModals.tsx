import React, { useMemo } from 'react';
import styled from 'styled-components';
import { View } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';

import { NotificationModalGPS } from 'molecules/NotificationModal/NotificationModalGPS';
import { NotificationModalPush } from 'molecules/NotificationModal/NotificationModalPush';
import { NotificationModalPushProviders } from 'molecules/NotificationModal/NotificationModalPushProviders';
import { NotificationModalGPSRouteMap } from 'molecules/NotificationModal/NotificationModalGPSRouteMap';

export enum ModalTypes {
  modalGPS = 'modalGPS',
  modalPush = 'modalPush',
  modalPushProviders = 'modalPushProviders',
  modalGPSRouteMap = 'modalGPSRouteMap',
}

interface IProps {
  navigation: StackNavigationProp<{}>;
  route: { params: { modalType: ModalTypes } };
}

export const ManagerNotificationModals = ({ navigation, route }: IProps) => {
  const modalType = useMemo(() => {
    if (route.params) {
      return route.params.modalType;
    }
    return null;
  }, [route]);

  return (
    <Wrapper>
      {modalType === ModalTypes.modalGPS && <NotificationModalGPS />}
      {modalType === ModalTypes.modalPush && <NotificationModalPush />}
      {modalType === ModalTypes.modalPushProviders && <NotificationModalPushProviders />}
      {modalType === ModalTypes.modalGPSRouteMap && <NotificationModalGPSRouteMap navigation={navigation} />}
    </Wrapper>
  );
};

const Wrapper = styled(View)`
  height: 100%;
  width: 100%;
`;
