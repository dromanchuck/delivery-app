import React, { memo, useCallback } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { getFontFamily } from 'services/FontService';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import i18next from 'i18next';
import moment from 'moment';
import { useNavigation } from '@react-navigation/core';

import { Icon, EIconsNames } from 'atoms';
import { ReminderCircle } from 'molecules';
import { COLORS } from 'core/constants';

import { IVessel } from 'core/reducers/VesselsReducer';
import { SCREEN_WIDTH } from 'services/PlatformService';
import { SCREENS } from 'navigation';

interface IProps extends IVessel {
  withSeparator?: boolean;
}

export const VesselItem = memo(
  ({
    icon_url,
    rented_on,
    type_name,
    rented_from,
    withSeparator = true,
    indicator,
    daysRemaining,
    status,
    id,
    name,
  }: IProps) => {
    const { t } = useTranslation('vessels');
    const navigation = useNavigation();
    const rentedOn = moment(rented_on);

    const rentedDate = rentedOn.locale(i18next.language).format('DD.MM');

    const showCurrentVessel = useCallback(() => {
      navigation.navigate(SCREENS.Vessel, { id });
    }, [navigation, id]);

    return (
      <Container withSeparator={withSeparator} activeOpacity={0.8} onPress={showCurrentVessel}>
        <Content>
          <TextContainer>
            <Title>{name}</Title>
            <Description>{t('Rented at', { shopName: rented_from })}</Description>
            <InfoTextContainer>
              <DateText>{t('On', { date: rentedDate })}</DateText>
              <Dot />
              <DateText>{type_name}</DateText>
            </InfoTextContainer>
          </TextContainer>
          <ImageContainer>
            {icon_url ? (
              <VesselImage source={{ uri: icon_url }} />
            ) : (
              <Icon width={49} height={29} name={EIconsNames.bowl} />
            )}
          </ImageContainer>
        </Content>
        <Footer>
          <ReminderCircle indicator={indicator} daysRemaining={daysRemaining} status={status} />
        </Footer>
      </Container>
    );
  },
);

const Container = styled(TouchableOpacity)<{ withSeparator: boolean }>`
  padding: 16px;
  ${({ withSeparator }) =>
    withSeparator
      ? `
  border-bottom-width: 1;
  border-bottom-color: ${COLORS.divider};
  `
      : ''}
`;

const Content = styled(View)`
  flex-direction: row;
  justify-content: space-between;
`;
const TextContainer = styled(View)``;

const Title = styled(Text)`
  font-family: ${getFontFamily('WorkSans')};
  font-weight: 800;
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoal};
  width: ${SCREEN_WIDTH - 110};
`;
const Description = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-weight: 400;
  font-size: 14px;
  line-height: 20px;
  color: ${COLORS.charcoal};
  margin-top: 6px;
`;
const InfoTextContainer = styled(View)`
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  margin-top: 6px;
`;
const DateText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-weight: 400;
  font-size: 14px;
  line-height: 20px;
  color: ${COLORS.charcoalLight};
`;

const ImageContainer = styled(View)`
  width: 64px;
  height: 64px;
  background-color: ${COLORS.divider};
  justify-content: center;
  align-items: center;
`;

const Footer = styled(View)`
  flex-direction: row;
  margin-top: 16px;
  justify-content: space-between;
`;

const VesselImage = styled(Image)`
  width: 64px;
  height: 64px;
`;

const Dot = styled(View)`
  width: 4px;
  height: 4px;
  background: ${COLORS.charcoalLight};
  border-radius: 4;
  margin-right: 8;
  margin-left: 8;
`;
