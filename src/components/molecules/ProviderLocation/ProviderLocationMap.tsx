import React, { memo } from 'react';
import Config from 'react-native-config';
import MapboxGL from '@react-native-mapbox-gl/maps';

import { ProviderPin } from 'pages/SearchMap/pins/ProviderPin';

MapboxGL?.setAccessToken(Config.MAP_TOKEN);
MapboxGL?.setTelemetryEnabled(false);

interface IProps {
  providerIconUrl: string;

  coordinates: number[] | null;
}

export const ProviderLocationMap = memo(({ providerIconUrl, coordinates }: IProps) => {
  return coordinates ? (
    MapboxGL ? (
      <MapboxGL.MapView
        style={{ flex: 1, position: 'relative' }}
        styleURL={Config.MAP_STYLES}
        logoEnabled={false}
        attributionEnabled={false}
        scrollEnabled={false}
        pitchEnabled={false}>
        <ProviderPin
          marker={{
            selected: true,
            provider_icon_url: providerIconUrl,
            coordinates: { coordinates },
          }}
        />
        <MapboxGL.Camera defaultSettings={{ centerCoordinate: coordinates, zoomLevel: 12 }} />
      </MapboxGL.MapView>
    ) : null
  ) : null;
});
