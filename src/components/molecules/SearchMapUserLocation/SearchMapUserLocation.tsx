import MapboxGL, { SymbolLayerStyle, CircleLayerStyle } from '@react-native-mapbox-gl/maps';
import { COLORS } from 'core/constants';
import React, { memo, ComponentProps } from 'react';

interface IProps {
  onUpdate: ComponentProps<typeof MapboxGL.UserLocation>['onUpdate'];
}

export const SearchMapUserLocation = memo(({ onUpdate }: IProps) => {
  const onPress = () => {};
  return (
    <MapboxGL.UserLocation onPress={onPress} visible={true} onUpdate={onUpdate}>
      <MapboxGL.CircleLayer
        key="mapboxUserLocationPulseCircle"
        id="mapboxUserLocationPulseCircle"
        belowLayerID="singlePoint"
        style={layerStyles.pulse}
      />
      <MapboxGL.CircleLayer
        key="mapboxUserLocationWhiteCircle"
        id="mapboxUserLocationWhiteCircle"
        belowLayerID="singlePoint"
        style={layerStyles.background}
      />
      <MapboxGL.CircleLayer
        key="mapboxUserLocationOrangeCicle"
        id="mapboxUserLocationOrangeCicle"
        aboveLayerID="mapboxUserLocationWhiteCircle"
        belowLayerID="singlePoint"
        style={layerStyles.foreground}
      />
    </MapboxGL.UserLocation>
  );
});

export const layerStyles = {
  pulse: {
    circleRadius: 66,
    circleColor: COLORS.tabasco,
    circleOpacity: 0.2,
    circlePitchAlignment: 'map',
  } as CircleLayerStyle,
  background: {
    circleRadius: 11,
    circleColor: '#fff',
    circlePitchAlignment: 'map',
  } as CircleLayerStyle,
  foreground: {
    circleRadius: 8,
    circleColor: COLORS.tabasco,
    circlePitchAlignment: 'map',
  } as CircleLayerStyle,
  shape: {
    zIndex: 40000,
  } as SymbolLayerStyle,
};
