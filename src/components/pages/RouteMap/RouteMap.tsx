import React, { memo, useState, useEffect, RefObject, createRef } from 'react';
import { View, Alert, StyleSheet, StatusBar, TouchableOpacity } from 'react-native';

import { useSelector } from 'react-redux';
import { StackNavigationProp } from '@react-navigation/stack';
import styled from 'styled-components';
import MapboxClient from 'mapbox';
import { multiLineString, lineString } from '@turf/helpers';
import bbox from '@turf/bbox';
import { useTranslation } from 'react-i18next';
import Config from 'react-native-config';

import { SearchMapUserLocation } from 'molecules';
import { FadeTransition, Icon, EIconsNames } from 'atoms';
import { selectProviderMapData } from 'selectors';
import { IProvider } from 'core';
import { RouteMapMenu, RoutingType } from 'organisms';

import { Route } from './Route';
import { useAccessLocationEffect } from '../SearchMap/useAccessLocationEffect';

import { useOnceCallback } from 'hooks';
import { COLORS } from 'core/constants';
import { isIOS, SCREEN_HEIGHT } from 'services/PlatformService';
import { ProviderPin } from 'pages/SearchMap/pins/ProviderPin';

const mapBoxClient = new MapboxClient(Config.MAP_TOKEN);

let MapboxGL = require('@react-native-mapbox-gl/maps').default;

MapboxGL.setAccessToken(Config.MAP_TOKEN);
MapboxGL.setTelemetryEnabled(false);

interface IProps {
  navigation: StackNavigationProp<{ OrderStatus: any }>;
  route: { params: IProvider };
}

const mapRef: RefObject<any> = createRef();
const cameraRef: RefObject<any> = createRef();

export const RouteMap = memo(({ navigation, route }: IProps) => {
  const [userLocation, setUserLocation] = useState(null);
  const [detailedRoute, setDetailedRoute] = useState<any>(null);
  const [duration, setDuration] = useState<number | null>(null);
  const [distance, setDistance] = useState<number | null>(null);
  const [loadingOver, setLoadingOver] = useState<boolean>(false);
  const [bounds, setBounds] = useState<any>(null);
  const [showNavigation, setShowNavigation] = useState(false);
  const [routingType, setRoutingType] = useState(RoutingType.driving);
  const [summary, setSummary] = useState('');
  const [followUser, setFollowUser] = useState(false);
  const [isError, setIsError] = useState(false);

  const { t } = useTranslation('orderStatus');

  const routeParams = route.params ? route.params : (useSelector(selectProviderMapData) as IProvider);
  const { name, address } = route.params ? route.params : (useSelector(selectProviderMapData) as IProvider);
  const coordinates = routeParams?.coordinates?.coordinates;
  const [center, setCenter] = useState(coordinates);
  const hasAccessLocation = useAccessLocationEffect();

  const downloadRoute = async () => {
    try {
      if (userLocation) {
        const res = await mapBoxClient.getDirections(
          [
            {
              latitude: userLocation?.latitude,
              longitude: userLocation?.longitude,
            },
            {
              latitude: coordinates[1],
              longitude: coordinates[0],
            },
          ],
          { profile: routingType, geometry: 'polyline6', steps: true },
        );

        const routeData = res.entity.routes[0];
        const { legs } = routeData;
        const [firstLeg] = legs;
        const steps = firstLeg.steps.map(step => step.geometry.coordinates);

        setDetailedRoute(multiLineString(steps));
        setDuration(routeData.duration);
        setDistance(routeData.distance);
        setSummary(firstLeg.summary);
        setLoadingOver(true);

        return Promise.resolve(true);
      }
    } catch (err) {
      setIsError(true);
    }
  };

  const getDirections = () => {
    if (!hasAccessLocation) {
      navigation.navigate('ManagerNotificationModals', { modalType: 'modalPush' });
      return;
    }

    if (isError) {
      Alert.alert(t('tooFar'));
      return;
    }

    const { latitude, longitude } = userLocation;

    const line = lineString([[longitude, latitude], coordinates]);

    const [minLong, minLat, maxLong, maxLat] = bbox(line);

    const southWest: [number, number] = [minLong, minLat];
    const northEast: [number, number] = [maxLong, maxLat];

    const bounds = {
      ne: northEast,
      sw: southWest,
      paddingLeft: 100,
      paddingRight: 100,
      paddingBottom: 150,
    };

    setBounds(bounds);
    setShowNavigation(true);
  };

  const onUpdateUserLocation = (event: { coords }) => {
    setUserLocation(event?.coords);
  };

  const setRoutingTypeHandler = (routing: RoutingType) => {
    cameraRef.current?.fitBounds(bounds.ne, bounds.sw, [0, 100, 100, 150], 300);
    setRoutingType(routing);
  };

  useEffect(() => {
    downloadRoute();
  }, [userLocation, routingType]);

  const seeMyLocation = () => {
    if (userLocation) {
      setCenter([userLocation.longitude, userLocation.latitude]);
      cameraRef.current?.zoomTo(15, 400);
      cameraRef.current?.flyTo([userLocation.longitude, userLocation.latitude], 100);
    }
  };

  const onPressGo = () => {
    if (userLocation) {
      setFollowUser(true);

      cameraRef.current?.setCamera({
        centerCoordinate: [userLocation?.longitude, userLocation?.latitude],
        heading: userLocation?.heading,
        pitch: 45,
        zoomLevel: 17,
      });
    }
  };

  return (
    <>
      <Container>
        <StatusBar barStyle={isIOS ? 'dark-content' : 'light-content'} animated />
        <BtnMainScreen>
          <TouchableOpacity onPress={navigation.goBack} style={{ paddingBottom: 30 }}>
            <Icon name={EIconsNames.arrowLeftBlack} width={18} height={18} />
          </TouchableOpacity>
        </BtnMainScreen>
        <FadeTransition style={{ flex: 1 }}>
          {MapboxGL ? (
            <MapboxGL.MapView
              ref={mapRef}
              style={styles.container}
              styleURL={Config.MAP_STYLES}
              logoEnabled={false}
              compassEnabled={false}
              pitchEnabled={false}
              localizeLabels={true}
              regionDidChangeDebounceTime={600}>
              <SearchMapUserLocation onUpdate={onUpdateUserLocation} />
              <MapboxGL.Camera
                ref={cameraRef}
                bounds={bounds}
                defaultSettings={{ centerCoordinate: center, zoomLevel: 13 }}
                centerCoordinate={center}
                followZoomLevel={17}
                followPitch={45}
                followUserLocation={followUser}
                followUserMode="course"
              />
              {loadingOver && showNavigation && <Route route={detailedRoute} />}
              <ProviderPin
                marker={{
                  selected: false,
                  provider_icon_url: routeParams?.providerIconUrl,
                  coordinates: { coordinates },
                }}
              />
            </MapboxGL.MapView>
          ) : null}
          {hasAccessLocation && (
            <IconContainer>
              <IconWrapper activeOpacity={0.8} onPress={seeMyLocation}>
                <Icon name={EIconsNames.myPosition} />
              </IconWrapper>
            </IconContainer>
          )}
        </FadeTransition>
      </Container>
      <RouteMapMenu
        getDirections={getDirections}
        duration={duration}
        routingType={routingType}
        showDirections={showNavigation}
        distance={distance}
        summary={summary}
        changeRoutingType={setRoutingTypeHandler}
        onPressGo={onPressGo}
        name={name}
        address={address}
      />
    </>
  );
});

export const styles = StyleSheet.create({
  container: { flex: 1, position: 'relative' },
});

const BtnMainScreen = styled(View)`
  display: flex;
  position: absolute;
  top: 60px;
  left: 30px;
  z-index: 100;
  height: 50px;
  width: 50px;
`;

const Container = styled(View)`
  position: relative;
  height: ${SCREEN_HEIGHT - 150};
`;

const IconWrapper = styled(TouchableOpacity)`
  width: 44;
  height: 44;
  border-radius: 32px;
  background: ${COLORS.charcoal};
  box-shadow: 0px 4px 16px rgba(134, 134, 134, 0.16);
  align-items: center;
  justify-content: center;
  z-index: 100;
`;

const IconContainer = styled(View)`
  position: absolute;
  right: 10;
  top: 50;
`;
