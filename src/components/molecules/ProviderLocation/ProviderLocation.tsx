import React, { useCallback } from 'react';
import styled from 'styled-components';

import { View, Text, TouchableOpacity } from 'react-native';
import Image from 'react-native-fast-image';
import Animated, { SlideInRight } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/core';

import { getFontFamily } from 'services/FontService';
import { Icon, EIconsNames } from 'atoms';
import { COLORS } from 'core/constants';
import { useMountState } from 'hooks';
import { ICoordinates } from 'core';

import { ProviderLocationMap } from './ProviderLocationMap';

interface IProps {
  mapImgUrl: string;
  providerName: string;
  locationName: string;
  providerLogo: string;
  coordinates: ICoordinates;
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export const ProviderLocation = ({ mapImgUrl, locationName, providerName, providerLogo, coordinates }: IProps) => {
  const navigation = useNavigation();
  const isMounted = useMountState();

  const onPress = useCallback(() => {
    navigation.navigate('RouteMap', {
      providerIconUrl: providerLogo,
      coordinates,
      name: providerName,
      address: locationName,
    });
  }, [providerLogo, coordinates, providerName, locationName]);

  return isMounted ? (
    <Wrapper onPress={onPress} activeOpacity={1} entering={SlideInRight}>
      <Info>
        <RightBlock>
          <MarkerIcon>
            <Icon name={EIconsNames.borderMarker} />
          </MarkerIcon>
          <TextWrapper>
            <ProviderName>{providerName}</ProviderName>
            <AddressWrapper>
              <Address>{locationName}</Address>
            </AddressWrapper>
          </TextWrapper>
        </RightBlock>
        {Boolean(onPress) && (
          <IconWrapper>
            <Icon name={EIconsNames.rightArrowBlack} width={8} height={14} />
          </IconWrapper>
        )}
      </Info>
      {mapImgUrl ? (
        <Map source={{ uri: mapImgUrl }} />
      ) : (
        <MapContainer>
          <ProviderLocationMap providerIconUrl={providerLogo} coordinates={coordinates?.coordinates} />
        </MapContainer>
      )}
    </Wrapper>
  ) : null;
};

const Wrapper = styled(AnimatedTouchable)`
  width: 100%;
  align-self: center;
`;

const MapContainer = styled(View)`
  width: 100%;
  height: 172;
`;

const Map = styled(Image)`
  width: 100%;
  height: 172;
  background: #f8f8f8;
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;
`;

const Info = styled(View)`
  flex-direction: row;
  padding: 16px 12.5px 16px 16px;
  position: relative;
  align-items: center;
  justify-content: space-between;
`;

const TextWrapper = styled(View)``;

const ProviderName = styled(Text)`
  font-size: 18px;
  line-height: 28px;
  align-items: center;
  color: ${COLORS.charcoal};
  font-family: ${getFontFamily('AlegreyaSans', 700)};
`;

const AddressWrapper = styled(View)`
  align-items: center;
  justify-content: flex-start;
  flex-direction: row;
  flex-wrap: wrap;
`;

const Address = styled(Text)`
  color: ${COLORS.charcoal};
  font-family: ${getFontFamily('AlegreyaSans')};
  font-size: 14px;
  line-height: 20px;
`;

const IconWrapper = styled(View)`
  margin-right: 4;
`;

const MarkerIcon = styled(View)`
  width: 40;
  height: 40;
  justify-content: center;
  align-items: center;
  margin-right: 16;
`;

const RightBlock = styled(View)`
  flex-direction: row;
`;
