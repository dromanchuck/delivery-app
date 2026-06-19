import { useState, useEffect } from 'react';
import Geolocation from 'react-native-geolocation-service';

import { useIsFocused } from '@react-navigation/native';

export const useAccessLocationEffect = (onGetAccessSuccess?: () => void) => {
  const [geoAccess, setGeoAccess] = useState(false);
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      Geolocation.getCurrentPosition(
        () => {
          setGeoAccess(true);
          onGetAccessSuccess?.();
        },
        () => {
          setGeoAccess(false);
        },
      );
    }
  }, [isFocused, onGetAccessSuccess]);

  return geoAccess;
};
