import React, { useEffect, useState, memo } from 'react';
import Config from 'react-native-config';
import MapboxGL from '@react-native-mapbox-gl/maps';

import { providersService } from 'services/ProvidersService';

import { ProviderPin } from '../SearchMap/pins/ProviderPin';

MapboxGL?.setAccessToken(Config.MAP_TOKEN);
MapboxGL?.setTelemetryEnabled(false);

interface IProps {
  providerIconUrl: string;
  providerID: number;
}

export const ProviderLocationMap = memo(({ providerIconUrl, providerID }: IProps) => {
  const [coordinates, setCoordinates] = useState<number | null>(null);

  useEffect(() => {
    providersService.getProviderById(providerID).then(({ data: provider }) => {
      setCoordinates(provider?.coordinates?.coordinates);
    });
  }, [setCoordinates, providerID]);

  return MapboxGL ? (
    <MapboxGL.MapView
      style={{ flex: 1, position: 'relative' }}
      styleURL={Config.MAP_STYLES}
      logoEnabled={false}
      attributionEnabled={false}
      scrollEnabled={false}
      pitchEnabled={false}>
      {coordinates ? (
        <>
          <ProviderPin
            marker={{
              selected: true,
              provider_icon_url: providerIconUrl,
              coordinates: { coordinates },
            }}
          />
          <MapboxGL.Camera defaultSettings={{ centerCoordinate: coordinates, zoomLevel: 12 }} />
        </>
      ) : null}
    </MapboxGL.MapView>
  ) : null;
});
