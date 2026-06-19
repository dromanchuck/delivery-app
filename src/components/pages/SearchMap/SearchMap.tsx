import React, { memo, useCallback, useState, RefObject, useRef, useEffect, useMemo } from 'react';
import { StyleSheet, View, StatusBar, InteractionManager } from 'react-native';
import Config from 'react-native-config';
import polygon from '@turf/bbox-polygon';
import booleanPointInPolygon from '@turf/boolean-point-in-polygon';
import { BorderlessButton } from 'react-native-gesture-handler';

import { SymbolLayerStyle } from '@react-native-mapbox-gl/maps';
import { useDispatch, useSelector } from 'react-redux';
import { StackNavigationProp } from '@react-navigation/stack';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import styled from 'styled-components';
import bbox from '@turf/bbox';
import { featureCollection, lineString, point } from '@turf/helpers';
import { useIsFocused } from '@react-navigation/core';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MapboxGL from '@react-native-mapbox-gl/maps';

import { SearchMapUserLocation } from 'molecules';
import { getMarkers } from 'core/reducers';
import { Icon, EIconsNames, Button, EButtonTheme } from 'atoms';
import { selectBounds, selectSelected, selectUserLocation, selectMarkers, selectIsGuest } from 'core/selectors';

import { SearchMapProviderCallout } from 'molecules/SearchMapCallout/SearchMapProviderCallout';

import {
  setSelectedPin,
  setProvidersSelectedLocation,
  gpsBlockedPermissionAction,
  setDeniedGPSStatus,
  addPotentialShopToFavorite,
  setPolygon,
} from 'core/reducers/MapReducer';

import { getProvidersByPolygon, showProviderPreloader } from 'core/reducers/ProvidersReducer';
import { getProviderLocations } from 'helpers/getProviderLocation';
import { isAndroid, isIOS } from 'services/PlatformService';
import { setPotentialShopId } from 'core/reducers/RecommendProviderReducer';
import { COLORS } from 'core/constants';

import { useAccessLocationEffect } from './useAccessLocationEffect';

interface IProps {
  navigation: StackNavigationProp<{ Provider: any; Providers: any }>;
}

export const SearchMap = memo(({ navigation }: IProps) => {
  const { t } = useTranslation('search');
  const [userLocation, setUserLocation] = useState(null);
  let camera: RefObject<any> = useRef();
  let searchMapRef: RefObject<any> = useRef();
  const dispatch = useDispatch();

  const bounds = useSelector(selectBounds);
  const selected = useSelector(selectSelected);

  const { markers, providers_markers: points, images } = useSelector(selectMarkers);
  const isGuest = useSelector(selectIsGuest);

  const insets = useSafeAreaInsets();

  const headerHeight = useMemo(() => 80 + insets.bottom, [insets.bottom]);
  const userCoordinates = useSelector(selectUserLocation);

  const [isClearPin, setIsClearPin] = useState(true);
  const [mapOpacity, setMapOpacity] = useState(0);
  const [isShowBtnExplore, setIsShowBtnExplore] = useState(false);
  const [loadPins, setLoadPins] = useState(true);
  const [zoomLevelMap, setZoomLevelMap] = useState(22);
  const [polygonMap, setPolygonMap] = useState(null);
  const [polygonGetProviders, setPolygonGetProviders] = useState(null);

  const isProvider = selected?.hasOwnProperty('location_id');

  const collection = featureCollection(points);

  const onRegionDidChange = useCallback(
    event => {
      const {
        properties: { visibleBounds, zoomLevel },
      } = event;
      const [ne, sw] = visibleBounds;
      const pol = polygon([sw[0], sw[1], ne[0], ne[1]]);
      const distance = getProviderLocations(sw, ne);
      const moreThan25km = Number(distance?.unit) >= 25 && distance?.unit === 'km';

      setZoomLevelMap(zoomLevel);
      setPolygonGetProviders(pol.geometry);

      if (polygonMap) {
        const pointPolygon = point(ne);
        const isSamePolygon = booleanPointInPolygon(pointPolygon, polygonMap);

        if (!isSamePolygon) {
          requestAnimationFrame(() => dispatch(getMarkers(pol.geometry)));

          setPolygonMap(pol);
          return;
        }
      }
      if (!polygonMap) {
        const increasedPolygon = polygon([sw[0] - 0.2, sw[1] - 0.2, ne[0] + 0.2, ne[1] + 0.2]);
        requestAnimationFrame(() => dispatch(getMarkers(increasedPolygon.geometry)));

        setPolygonMap(increasedPolygon);
      }

      if (moreThan25km && isShowBtnExplore) {
        setIsShowBtnExplore(false);
        return;
      }
      if (!moreThan25km && !isShowBtnExplore) {
        setIsShowBtnExplore(true);
        return;
      }
    },
    [markers, isShowBtnExplore, setIsShowBtnExplore, loadPins, setLoadPins, setZoomLevelMap, zoomLevelMap],
  );

  const moveToUser = useCallback(() => {
    if (userCoordinates && isAndroid) {
      setTimeout(() => {
        const line = lineString([
          [userCoordinates?.longitude - 0.007, userCoordinates?.latitude - 0.007],
          [userCoordinates?.longitude + 0.007, userCoordinates?.latitude - 0.007],
          [userCoordinates?.longitude + 0.007, userCoordinates?.latitude + 0.007],
          [userCoordinates?.longitude - 0.007, userCoordinates?.latitude + 0.007],
        ]);

        const [minLng, minLat, maxLng, maxLat] = bbox(line);
        camera.current?.fitBounds([minLng, minLat], [maxLng, maxLat], 2, 500);
        return;
      }, 1000);
    }
  }, [userCoordinates, camera]);

  const hasAccessLocation = useAccessLocationEffect(moveToUser);

  useEffect(() => {
    if (!hasAccessLocation && !userCoordinates) {
      setTimeout(
        () =>
          camera.current?.fitBounds(
            [110.07385416701771, 85.05112862791776],
            [-110.07385416703308, -85.05112862791907],
            2,
            500,
          ),
        1000,
      );
    }
  }, [hasAccessLocation, userCoordinates, camera]);

  useEffect(() => {
    if (hasAccessLocation && userCoordinates) {
      setTimeout(() => {
        const line = lineString([
          [userCoordinates?.longitude - 0.007, userCoordinates?.latitude - 0.007],
          [userCoordinates?.longitude + 0.007, userCoordinates?.latitude - 0.007],
          [userCoordinates?.longitude + 0.007, userCoordinates?.latitude + 0.007],
          [userCoordinates?.longitude - 0.007, userCoordinates?.latitude + 0.007],
        ]);

        const [minLng, minLat, maxLng, maxLat] = bbox(line);
        camera.current?.fitBounds([minLng, minLat], [maxLng, maxLat], 2, 500);
        return;
      }, 1000);
    }
  }, [hasAccessLocation, userCoordinates]);

  useEffect(() => {
    if (selected) {
      setIsClearPin(false);
    }

    if (bounds) {
      setTimeout(() => {
        const line = lineString(bounds.coordinates[0]);
        const [minLng, minLat, maxLng, maxLat] = bbox(line);

        camera.current?.fitBounds([minLng, minLat], [maxLng, maxLat], 2, 500);

        return;
      }, 1000);

      return;
    }

    return () => {
      InteractionManager.runAfterInteractions(() => {
        dispatch(setDeniedGPSStatus(false));

        if (isClearPin) {
          dispatch(setSelectedPin(null));
          dispatch(setProvidersSelectedLocation(null));
        }
      });
    };
  }, [userCoordinates, hasAccessLocation, dispatch, setDeniedGPSStatus, setProvidersSelectedLocation, setSelectedPin]);

  const isFocused = useIsFocused();

  useEffect(() => {
    if (hasAccessLocation === false && isFocused) {
      requestAnimationFrame(() => dispatch(gpsBlockedPermissionAction()));
      return;
    }
  }, [hasAccessLocation, gpsBlockedPermissionAction, dispatch]);

  const onMapPress = e => {
    dispatch(setSelectedPin(null));
    dispatch(setProvidersSelectedLocation(null));
  };

  const navigateToProvider = useCallback(
    data => {
      dispatch(setDeniedGPSStatus(false));

      if (data.provider_type === 'POTENTIAL_SHOP') {
        dispatch(setPotentialShopId(data.id));
        navigation.navigate('PotentialShop');
        return;
      }
      navigation.navigate('Provider', data);
    },
    [dispatch, setDeniedGPSStatus],
  );

  const changeFavoritePotentialShop = useCallback(
    data => {
      if (data.provider_type === 'POTENTIAL_SHOP') {
        dispatch(addPotentialShopToFavorite({ id: data.id, favorite: data.favorite }));

        return;
      }
    },
    [dispatch, setDeniedGPSStatus],
  );

  const goBack = useCallback(() => {
    navigation.navigate('Providers');
  }, [navigation]);

  const seeMyLocation = useCallback(() => {
    if (userLocation) {
      camera?.current?.flyTo([userLocation.longitude, userLocation.latitude], 1000);
    }
  }, [camera, userLocation]);

  const exploreThisArea = useCallback(() => {
    dispatch(setPolygon(polygonGetProviders));

    dispatch(showProviderPreloader(true));
    dispatch(getProvidersByPolygon());
    dispatch(setDeniedGPSStatus(false));

    navigation.navigate('Providers');
  }, [
    navigation,
    dispatch,
    setDeniedGPSStatus,
    getProvidersByPolygon,
    showProviderPreloader,
    polygonGetProviders,
    setPolygon,
  ]);

  const onShapePress = useCallback(
    ({ features }) => {
      const {
        properties: { cluster },
        geometry: { coordinates: coordinatesPin },
      } = features[0];

      if (cluster) {
        camera.current?.moveTo(coordinatesPin, 180);

        setTimeout(() => {
          camera.current?.zoomTo(zoomLevelMap + 1);
        }, 180);

        return;
      }
    },

    [zoomLevelMap],
  );

  return (
    <>
      <Wrapper>
        <StatusBar barStyle={isIOS ? 'dark-content' : 'light-content'} animated />

        {typeof hasAccessLocation === 'boolean' && MapboxGL && (
          <MapboxGL.MapView
            ref={searchMapRef}
            onPress={onMapPress}
            onRegionDidChange={onRegionDidChange}
            style={[styles.container, { opacity: mapOpacity }]}
            styleURL={Config.MAP_STYLES}
            regionDidChangeDebounceTime={600}
            compassEnabled={false}
            logoEnabled={false}
            pitchEnabled={false}
            localizeLabels={true}
            onDidFinishLoadingMap={() => setMapOpacity(1)}>
            <SearchMapUserLocation onUpdate={event => setUserLocation(event?.coords)} />
            <MapboxGL.Camera ref={camera} animationDuration={400} />
            {images && <MapboxGL.Images images={images} />}
            <MapboxGL.ShapeSource
              id="earthquakes"
              onPress={onShapePress}
              shape={collection}
              cluster={true}
              clusterMaxZoom={14}
              clusterMaxZoomLevel={15}
              clusterRadius={50}>
              <MapboxGL.SymbolLayer id="markers" filter={['has', 'point_count']} style={layerStyles.markers} />

              <MapboxGL.CircleLayer
                id="singlePoint"
                filter={['has', 'point_count']}
                belowLayerID="markers"
                style={layerStyles.singlePoint}
              />

              <MapboxGL.SymbolLayer
                id="iconPin"
                filter={['all', ['!', ['has', 'selected']], ['==', 'selected', false]]}
                style={layerStyles.iconPin}
              />
              <MapboxGL.SymbolLayer
                id="iconPinSelected"
                filter={['all', ['!', ['has', 'selected']], ['==', 'selected', true]]}
                style={layerStyles.iconPinSelected}
              />
              <MapboxGL.SymbolLayer
                id="singlePointImage"
                filter={['all', ['!', ['has', 'selected']], ['==', 'selected', false], ['!', ['has', 'point_count']]]}
                style={layerStyles.icon}
              />
              <MapboxGL.SymbolLayer
                id="singlePointSelectedImage"
                filter={['all', ['!', ['has', 'selected']], ['==', 'selected', true], ['!', ['has', 'point_count']]]}
                style={layerStyles.selectedIcon}
              />
            </MapboxGL.ShapeSource>
          </MapboxGL.MapView>
        )}

        {selected && isProvider && (
          <Custom>
            <SearchMapProviderCallout
              data={selected}
              onPress={navigateToProvider}
              hasAccessLocation={hasAccessLocation}
              userCoordinates={userCoordinates}
              changeFavoritePotentialShop={changeFavoritePotentialShop}
              isGuest={isGuest}
            />
          </Custom>
        )}
        {(!selected || (selected && !isProvider)) && isShowBtnExplore && (
          <Custom position={isIOS ? headerHeight - 76 : headerHeight - 64}>
            <ButtonBox>
              <StyledButton
                text={t('Explore this area')}
                onPress={exploreThisArea}
                isFullWidth={true}
                theme={EButtonTheme.red}
                height={48}
              />
            </ButtonBox>
          </Custom>
        )}
      </Wrapper>

      <BtnMainScreen>
        <BorderlessButton onPress={goBack} style={{ paddingBottom: 30 }}>
          <Icon name={EIconsNames.arrowLeftBlack} width={18} height={18} />
        </BorderlessButton>
      </BtnMainScreen>
      {hasAccessLocation && (
        <MyPosition position={headerHeight}>
          <IconWrapper activeOpacity={0.8} onPress={seeMyLocation}>
            <Icon name={EIconsNames.myPosition} />
          </IconWrapper>
        </MyPosition>
      )}
    </>
  );
});

export const styles = StyleSheet.create({
  container: { flex: 1, position: 'relative' },
});

export const layerStyles = {
  icon: {
    iconImage: ['get', 'iconUrl'],
    iconSize: 0.188,
    iconAnchor: 'bottom',
    iconOffset: [0, -58],
    iconAllowOverlap: true,
    iconTextFit: 'height',
  } as SymbolLayerStyle,
  selectedIcon: {
    iconImage: ['get', 'iconSelectedDefault'],
    iconSize: 0.188,
    iconAnchor: 'bottom',
    iconOffset: [0, -58],
    iconAllowOverlap: true,
    iconTextFit: 'height',
  } as SymbolLayerStyle,
  iconPin: {
    iconImage: ['get', 'iconUrlPin'],
    iconSize: 0.15,
    iconAnchor: 'bottom',
    iconOffset: [0, 0],
    iconAllowOverlap: true,
  } as SymbolLayerStyle,
  iconPinSelected: {
    iconImage: ['get', 'iconUrlPinSelected'],
    iconSize: 0.15,
    iconAnchor: 'bottom',
    iconOffset: [0, 0],
    iconAllowOverlap: true,
  } as SymbolLayerStyle,
  singlePoint: {
    circleRadius: 20,
    circleColor: '#241F21',
    circleStrokeWidth: 4,
    circleStrokeColor: '#241F21',
    iconOffset: [0, 0],
    iconAllowOverlap: true,
    textAllowOverlap: true,
  } as SymbolLayerStyle,
  singlePointShop: {
    circleRadius: 20,
    circleColor: '#D53912',
    circleStrokeWidth: 4,
    circleStrokeColor: '#241F21',
  },
  locationsMarkers: {
    textField: ['step', ['get', 'providers'], ['get', 'providers'], 100, '100+'],
    textSize: 15,
    textOffset: [0.7, -1.5],
    textColor: '#FDB12E',
    iconImage: ['get', 'iconUrl'],
    iconSize: 0.3,
    iconAllowOverlap: true,
    textAllowOverlap: true,
    iconAnchor: 'bottom',
  } as SymbolLayerStyle,
  markers: {
    textField: ['get', 'point_count'],
    textSize: 18,
    textColor: '#EEE8D8',
    textOffset: [0, 0],
    iconSize: 1,
    iconAllowOverlap: true,
    textAllowOverlap: true,
    iconAnchor: 'bottom',
  } as SymbolLayerStyle,
};

const BtnMainScreen = styled(View)`
  display: flex;
  position: absolute;
  top: 60px;
  left: 30px;
  height: 50px;
  width: 50px;
`;

const MyPosition = styled(View)<{ position: number }>`
  display: flex;
  position: absolute;
  right: 20;
  top: ${({ position }) => (isIOS ? position - 70 : position - 38)};
  width: 44;
  height: 44;
  border-radius: 32px;
  background: ${COLORS.charcoal};
  box-shadow: 0px 4px 16px rgba(134, 134, 134, 0.16);
  align-items: center;
  justify-content: center;

  padding-top: 1;
  padding-right: 2;
`;

const Wrapper = styled(View)`
  height: 100%;
  width: 100%;
`;

const Custom = styled(View)<{ position?: number }>`
  display: flex;
  position: absolute;
  left: 0;
  bottom: ${({ position }) => position || 0};
  z-index: 2;
  width: ${wp(100)};
`;

const StyledButton = styled(Button)`
  text-transform: uppercase;
`;

const ButtonBox = styled(View)`
  width: ${wp(100) - 32};
  margin-left: 16px;
`;

const IconWrapper = styled(BorderlessButton)`
  width: 44;
  height: 44;
  border-radius: 32px;
  background: ${COLORS.charcoal};
  box-shadow: 0px 4px 16px rgba(134, 134, 134, 0.16);
  align-items: center;
  justify-content: center;
  padding-top: 1;
  padding-right: 2;
`;
