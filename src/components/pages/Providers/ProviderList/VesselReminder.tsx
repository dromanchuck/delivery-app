import React, { useCallback, useMemo } from 'react';
import styled from 'styled-components';
import { View, Text } from 'react-native';
import { widthPercentageToDP } from 'react-native-responsive-screen';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/core';
import { useSelector } from 'react-redux';

import { COLORS } from 'core/constants';
import { EIconsNames, Icon, RectButton } from 'atoms';
import { ReminderCircle } from 'molecules';
import { getFontFamily } from 'services/FontService';
import { selectVessels, selectVesselShowMainScreenReminderAfter } from 'core/selectors';
import { IVessel } from 'core';

interface IVesselWithRamaining extends IVessel {
  daysRemaining: number;
  indicator: number;
}

export const VesselReminder = () => {
  const { t } = useTranslation('vesselReminder');
  const navigation = useNavigation();
  const vessels = useSelector(selectVessels);
  const reminderDays = useSelector(selectVesselShowMainScreenReminderAfter) || 0;

  const currentVessel = useMemo(
    () =>
      vessels?.reduce((acc: IVesselWithRamaining | null, vessel: IVesselWithRamaining) => {
        if (
          vessel &&
          vessel?.daysRemaining >= 0 &&
          vessel?.daysRemaining <= reminderDays &&
          vessel?.status !== 'LOST'
        ) {
          return acc && acc.daysRemaining <= vessel?.daysRemaining ? acc : vessel;
        }

        return acc;
      }, null),
    [vessels, reminderDays],
  );

  const onPress = useCallback(() => {
    navigation.navigate('Vessels');
  }, [navigation]);

  return currentVessel ? (
    <Wrapper activeOpacity={0.8} onPress={onPress}>
      <Icon name={EIconsNames.vesselReminder} width={80} height={80} />
      <TextBlock>
        <Description>{t('One of your dishes is soon due to be returned')}</Description>
        <ReminderCircle
          indicator={currentVessel?.indicator}
          daysRemaining={currentVessel?.daysRemaining}
          isDark={true}
          status={currentVessel.status}
        />
      </TextBlock>
      <Arrow>
        <Icon name={EIconsNames.rightArrow} width={10} height={10} />
      </Arrow>
    </Wrapper>
  ) : null;
};

const Wrapper = styled(RectButton)`
  height: 120;
  width: ${widthPercentageToDP(91.5)};
  align-self: center;
  align-items: center;
  background: ${COLORS.charcoal};
  padding: 16px 0 16px 16px;
  margin-bottom: 16;
  flex-direction: row;
`;

const TextBlock = styled(View)`
  flex: 1;
  margin-left: 16;
`;

const Arrow = styled(View)`
  width: 56;
  height: 100%;
  align-items: center;
  justify-content: center;
  align-self: flex-end;
`;

const Description = styled(Text)`
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('AlegreyaSans')};
  align-self: flex-start;
  margin-bottom: 16;
`;
