import React from 'react';
import styled from 'styled-components';
import MapboxGL from '@react-native-mapbox-gl/maps';
import { View, Text, TouchableOpacity } from 'react-native';
import Image from 'react-native-fast-image';

import { isIOS } from 'services/PlatformService';
import { Icon, EIconsNames } from 'atoms/Icon';
import { COLORS } from 'core/constants';

const PointComponent = isIOS ? MapboxGL.PointAnnotation : MapboxGL.MarkerView;

interface IProps {
  marker: any;
  pressProvider: (data) => void;
}

export const LocationPin = ({ marker, pressProvider }: IProps) => {
  const onSelected = () => {
    pressProvider(marker);
  };

  if (!marker) {
    return null;
  }

  const {
    selected,
    coordinates: { coordinates },
    total_provider_count,
    icon_location_type_url,
    icon_url,
  } = marker;

  return (
    <>
      <PointComponent coordinate={coordinates} id={`location_tuch_${marker.id}`} anchor={{ x: 0.5, y: 1 }}>
        <TouchableOpacity
          onPress={onSelected}
          activeOpacity={1}
          style={{
            height: isIOS ? 50 : 60,
            width: 85,
            position: 'relative',
            zIndex: 1,
          }}>
          <IconWrapper>
            <Icon
              height={7}
              width={11}
              name={selected ? EIconsNames.selectedCalloutTriangle : EIconsNames.calloutTriangle}
            />
          </IconWrapper>

          <CircleLong selected={selected}>
            <IconBackground selected={selected}>
              {Boolean(icon_url) && <InnerCircle source={{ uri: icon_url }} />}
              {Boolean(!icon_url && icon_location_type_url) && <InnerCircle source={{ uri: icon_location_type_url }} />}
              {Boolean(!icon_url && !icon_location_type_url) && (
                <Icon name={EIconsNames.building} width={32} height={32} />
              )}
            </IconBackground>
            <MarkerCountLong selected={selected}>{total_provider_count}</MarkerCountLong>
          </CircleLong>
        </TouchableOpacity>
      </PointComponent>
      <PointComponent
        coordinate={coordinates}
        id={`location_${marker.id}`}
        anchor={{ x: 0, y: 0 }}
        onSelected={onSelected}
        styles={{ height: 60, width: 85 }}>
        <Point>
          <View
            style={{
              height: 60,
              width: 85,
            }}></View>
        </Point>
      </PointComponent>
    </>
  );
};

const IconWrapper = styled(View)`
  position: absolute;
  bottom: 0;
  left: 40;
`;

const InnerCircle = styled(Image)`
  width: 32;
  height: 32;
  border-radius: 25;
  z-index: 100;
`;

const CircleLong = styled(View)<{ selected: boolean }>`
  position: absolute;
  width: 85;
  height: 48;
  background: ${({ selected }) => (selected ? COLORS.tabasco : COLORS.charcoal)};
  border-radius: 25;
  bottom: 6.8;
  align-items: center;
  justify-content: space-between;
  flex-direction: row;
  padding: 8px;
`;

const MarkerCountLong = styled(Text)<{ selected: boolean }>`
  font-weight: 600;
  font-size: 15px;
  line-height: 20px;
  padding-right: 10px;
  color: ${COLORS.eggWhite};
`;

const IconBackground = styled(View)<{ selected: boolean }>`
  width: 32px;
  height: 32px;
  border-radius: 16px;
  background: ${({ selected }) => (selected ? COLORS.charcoal : COLORS.tabasco)};
`;

const Point = styled(View)`
  height: 2px;
  width: 2px;
`;
