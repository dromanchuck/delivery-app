import React from 'react';
import MapboxGL from '@react-native-mapbox-gl/maps';
import { COLORS } from 'core/constants';

interface IProps {
  route: any;
}

export const Route = ({ route }: IProps) => {
  return (
    <MapboxGL.ShapeSource id="routeSource" shape={route}>
      <MapboxGL.LineLayer id="routeFill" style={{ lineColor: COLORS.tabasco, lineWidth: 6 }} />
    </MapboxGL.ShapeSource>
  );
};
