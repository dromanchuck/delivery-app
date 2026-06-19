import React from 'react';
import styled from 'styled-components';
import MapboxGL from '@react-native-mapbox-gl/maps';
import { View, TouchableOpacity } from 'react-native';
import Image from 'react-native-fast-image';

import { isIOS } from 'services/PlatformService';
import { Icon, EIconsNames } from 'atoms/Icon';
import { COLORS } from 'core/constants';

const PointComponent = isIOS ? MapboxGL.PointAnnotation : MapboxGL.MarkerView;

interface IProps {
  marker: any;
  pressProvider?: (data) => void;
}

export const ProviderPin = ({ marker, pressProvider }: IProps) => {
  const onSelected = () => {
    if (pressProvider) {
      pressProvider(marker);
    }
  };

  if (!marker) {
    return null;
  }

  const {
    selected,
    provider_icon_url,
    coordinates: { coordinates },
  } = marker;

  return (
    <>
      <PointComponent coordinate={coordinates} id={`provider_tuch_${marker.id}`} anchor={{ x: 0.5, y: 1 }}>
        <TouchableOpacity
          onPress={onSelected}
          activeOpacity={1}
          style={{
            height: 62,
            width: 50,
            position: 'relative',
            zIndex: 1,
            bottom: 0,
          }}>
          <IconWrapper>
            <Icon name={selected ? EIconsNames.selectedCalloutTriangle : EIconsNames.calloutTriangle} />
          </IconWrapper>
          <Circle selected={selected}>
            {provider_icon_url ? (
              <InnerCircle selected={selected} source={{ uri: provider_icon_url }} />
            ) : (
              <Icon name={EIconsNames.shop} width={19} height={16} />
            )}
          </Circle>
        </TouchableOpacity>
      </PointComponent>
      <PointComponent
        coordinate={coordinates}
        id={`provider_${marker.id}`}
        anchor={{ x: 0, y: 0 }}
        onSelected={onSelected}
        styles={{ height: 60, width: 40 }}>
        <Point>
          <View
            style={{
              height: 60,
              width: 40,
            }}
          />
        </Point>
      </PointComponent>
    </>
  );
};

const IconWrapper = styled(View)`
  position: absolute;
  bottom: 0;
  left: 12;
`;

const Circle = styled(View)<{ selected: boolean }>`
  position: absolute;
  bottom: 13px;
  width: 48;
  height: 48;
  background: ${({ selected }) => (selected ? COLORS.charcoal : COLORS.tabasco)};
  border-radius: 25;
  align-items: center;
  justify-content: center;
  border-width: 5px;
  border-color: ${({ selected }) => (selected ? COLORS.tabasco : COLORS.charcoal)};
`;

const InnerCircle = styled(Image)<{ selected: boolean }>`
  width: 38;
  height: 38;
  background: ${({ selected }) => (selected ? COLORS.tabasco : COLORS.charcoal)};
  border-radius: 19;
`;

const Point = styled(View)`
  height: 2px;
  width: 2px;
`;
