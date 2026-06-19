import React from 'react';
import styled from 'styled-components';
import { View, Text, ScrollView } from 'react-native';

import { useTranslation } from 'react-i18next';

import { IWorkingHour, ICoordinates } from 'core';
import { getFontFamily } from 'services/FontService';
import { SCREEN_HEIGHT, WINDOW_WIDTH } from 'services/PlatformService';

import { Icon, EIconsNames, NavigationButton } from 'atoms';
import { useNavigation } from '@react-navigation/core';
import { CallButton } from '../CallButton';
import { COLORS } from 'core/constants';

interface IProps {
  workingHours: IWorkingHour[];
  address: string;
  providerIconUrl: string;
  coordinates: ICoordinates;
  name: string;
  onClose: () => void;
  phone?: string;
}

export const WorkingHoursList = ({
  workingHours,
  phone,
  address,
  providerIconUrl,
  coordinates,
  name,
  onClose,
}: IProps) => {
  const { t } = useTranslation('workingHours');
  const { t: tCart } = useTranslation('cart');
  const navigation = useNavigation();

  const showOnMap = () => {
    onClose();
    navigation.navigate('RouteMap', { providerIconUrl, coordinates, name, address });
  };

  return (
    <Wrapper bounces={false}>
      <Container>
        {workingHours.map(({ day, timetable, isWorkInCurrentDay, is24h }: any) => {
          return (
            <DayRow key={day}>
              <Day>{tCart(day?.toUpperCase())}</Day>
              {is24h ? (
                <Time>{t('All day')}</Time>
              ) : (
                <Time>{isWorkInCurrentDay ? timetable.map((time: string) => time).join(', ') : t('Closed')}</Time>
              )}
            </DayRow>
          );
        })}
      </Container>
      {phone && (
        <ButtonWrapper>
          <CallButton phoneNumber={phone} message={t('Call the shop')} />
        </ButtonWrapper>
      )}
      <ButtonWrapper>
        <NavigationButton onPress={showOnMap} title={address} message={t('Show on the map')}>
          <Icon name={EIconsNames.pin} width={40} height={40} />
        </NavigationButton>
      </ButtonWrapper>
    </Wrapper>
  );
};

const DayRow = styled(View)`
  flex-direction: row;
  justify-content: space-between;
`;

const Day = styled(Text)`
  color: ${COLORS.charcoalLight};
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  text-transform: capitalize;
  font-size: 16px;
  line-height: 24px;
  width: 80px;
`;

const Time = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  color: ${COLORS.charcoal};
  margin-bottom: 10;
  width: ${WINDOW_WIDTH > 410 ? 200 : 120};
  text-align: right;
  font-size: 16px;
  line-height: 24px;
`;

const Wrapper = styled(ScrollView)`
  width: 100%;
  align-self: center;
  max-height: ${SCREEN_HEIGHT - 300};
`;

const Container = styled(View)`
  padding: 16px;
  margin-bottom: 8;
  margin-top: 8;
`;

const ButtonWrapper = styled(View)`
  margin-bottom: 24;
  padding-left: 16;
  padding-right: 16;
`;
