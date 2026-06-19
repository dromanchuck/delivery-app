import React, { ReactNode, useEffect, useState } from 'react';
import styled from 'styled-components';
import { Text, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';

import { getFontFamily } from 'services/FontService';
import { Icon, EIconsNames } from 'atoms';
import { NotificationModal } from 'molecules';
import { ButtonModal } from 'molecules/NotificationModal/ButtonModal';

interface IButton {
  hasBorder: boolean;
}

interface IProps {
  isVisible: boolean;
  onClose: () => void;
}

export const StopAcceptingOrderModal = ({ isVisible, onClose }: IProps) => {
  const { t } = useTranslation('providersList');

  const onPress = () => {
    onClose();
  };

  return (
    <NotificationModal
      isVisible={isVisible}
      title={t('Temporarily closed, come back later')}
      text={t('This shop does not accept orders at the moment')}
      icon={EIconsNames.alertTriangle}>
      <>
        <ButtonModal isGreen={false} onPress={onPress} text={t('OK')} />
      </>
    </NotificationModal>
  );
};
