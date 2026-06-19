import React, { useState, useEffect, memo, useCallback } from 'react';
import styled from 'styled-components';
import Animated, { Extrapolate, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

import { useSelector, useDispatch } from 'react-redux';
import { Alert } from 'react-native';
import { useTranslation } from 'react-i18next';

import { selectIsGuest, selectProductsIsLoading, selectProductsCategories, selectUserLocation } from 'selectors';
import { WorkingHours } from 'molecules';
import { IProvider, IState, resetError } from 'core';

import { getDistance, getProviderLocations } from 'helpers/getProviderLocation';
import { IProviderInfo } from 'molecules';
import { ProviderImage } from 'atoms';

import { PROVIDER_IMAGE_HEIGHT } from './constants';
import { Header } from './Header';
import { Tabs } from './Tabs';

interface IProps extends IProvider {
  differentProvider: boolean;
  addToFavoritesHandler: (favorite: boolean) => void;
  goBackHandler: () => void;
  onSearch: () => void;
}

export const Provider = memo((props: IProps) => {
  const {
    workingHours,
    name,
    favorite,
    backgroundImage,
    rating,
    preparationTime,
    address,
    id,
    providerIconUrl,
    likes,
    workingHoursCurrentInfo,
    time_zone,
    infoStopAcceptingOrders,
    isOfflineTerminal,
    distance,
    working_hours,
    description,
    coordinates,
    has_delivery,
    differentProvider,
    is_any_product_allow_own_customer_package,
    is_any_product_allow_julienne_package,
    has_dine_in,
    announcement,
    onSearch,
    addToFavoritesHandler,
    goBackHandler,
  } = props;

  const dispatch = useDispatch();
  const scrollY = useSharedValue(0);

  const [isWorkingHoursVisible, showWorkingHours] = useState(false);
  const isGuest = useSelector(selectIsGuest);

  const isLoading = useSelector(selectProductsIsLoading);
  const error = useSelector(({ cart }: IState) => cart?.error);
  const { t } = useTranslation('cart');
  const { categories, isShowAllProducts } = useSelector(selectProductsCategories);
  const userCoordinates = useSelector(selectUserLocation);

  const distanceKM = distance
    ? getDistance(distance)
    : userCoordinates && userCoordinates?.latitude !== 0 && userCoordinates?.longitude !== 0 && coordinates
    ? getProviderLocations(
        [userCoordinates.latitude, userCoordinates.longitude],
        [coordinates.coordinates[1], coordinates.coordinates[0]],
        'kilometers',
      )
    : null;

  const openProvidersTimetable = useCallback(() => {
    showWorkingHours(true);
  }, [showWorkingHours, isWorkingHoursVisible]);

  useEffect(() => {
    if (error?.message?.includes('Actual tariff')) {
      Alert.alert(t('Warning'), t('Impossible to add product'));
      dispatch(resetError());
    }
  }, [dispatch, error, t]);

  const providerInfoProps: IProviderInfo = {
    providerIconUrl,
    likes,
    rating,
    preparationTime,
    location: address,
    workingHours: working_hours,
    showWorkingHours: openProvidersTimetable,
    distance: distanceKM,
    time_zone,
    name,
    infoStopAcceptingOrders,
    isLoading,
    workingHoursCurrentInfo,
    isOfflineTerminal,
  };

  const closeWorkingHours = useCallback(() => {
    showWorkingHours(false);
  }, [showWorkingHours]);

  const imageWrapperStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: interpolate(
            scrollY.value,
            [0, PROVIDER_IMAGE_HEIGHT + 10, PROVIDER_IMAGE_HEIGHT + 200],
            [0, -PROVIDER_IMAGE_HEIGHT - 10, -PROVIDER_IMAGE_HEIGHT - 200],
            Extrapolate.CLAMP,
          ),
        },
      ],
    };
  }, [scrollY]);

  return (
    <>
      <ImageWrapper style={imageWrapperStyle}>
        <ProviderImage
          imageUrl={backgroundImage}
          scrollY={scrollY}
          height={PROVIDER_IMAGE_HEIGHT}
          providerIconUrl={providerIconUrl}
          providerName={name}
          address={address}
        />
      </ImageWrapper>
      <Tabs
        providerId={id}
        scrollY={scrollY}
        isLoading={isLoading || differentProvider}
        isOfflineTerminal={isOfflineTerminal}
        infoStopAcceptingOrders={infoStopAcceptingOrders}
        categories={categories}
        isShowAllProducts={isShowAllProducts}
        isOpen={workingHoursCurrentInfo?.isOpen}
        providerInfoProps={providerInfoProps}
        description={description}
        has_delivery={has_delivery}
        has_dine_in={has_dine_in}
        is_any_product_allow_own_customer_package={is_any_product_allow_own_customer_package}
        is_any_product_allow_julienne_package={is_any_product_allow_julienne_package}
        announcement={announcement}
      />

      {workingHours && <WorkingHours onClose={closeWorkingHours} isVisible={isWorkingHoursVisible} {...props} />}
      <Header
        goBack={goBackHandler}
        addToFavorites={addToFavoritesHandler}
        name={name}
        isGuest={isGuest}
        favorite={favorite}
        onSearch={onSearch}
        scrollY={scrollY}
      />
    </>
  );
});

const ImageWrapper = styled(Animated.View)`
  position: absolute;
  height: ${PROVIDER_IMAGE_HEIGHT};
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
`;
