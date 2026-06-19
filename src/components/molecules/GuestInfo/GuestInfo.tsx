import React from 'react';
import styled from 'styled-components';

import { View, Text } from 'react-native';
import { useTranslation } from 'react-i18next';

import { GuestAvatar } from 'atoms';
import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

export const GuestInfo = () => {
  const { t } = useTranslation('guestMenu');

  return (
    <GuestInfoContainer>
      <GuestLogo>
        <GuestAvatar />
      </GuestLogo>
      <GuestName>{t('Guest User')}</GuestName>
    </GuestInfoContainer>
  );
};

const GuestInfoContainer = styled(View)`
  flex-direction: row;
  align-items: center;
  margin: 24px 0;
  padding: 0 16px;
`;

const GuestLogo = styled(View)`
  margin-right: 16px;
`;

const GuestName = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  font-size: 18px;
  line-height: 28px;
  color: ${COLORS.charcoal};
`;
