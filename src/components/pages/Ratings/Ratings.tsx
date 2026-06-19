import React, { useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { View, StatusBar, ActivityIndicator, RefreshControl, FlatList } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackNavigationProp } from '@react-navigation/stack';
import { useDispatch, useSelector } from 'react-redux';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { DrawerActions } from '@react-navigation/native';

import { IWorkingHoursCurrentInfo } from 'core/types';
import { ScreenHeader, ProviderCard } from 'molecules';
import { Icon, EIconsNames } from 'atoms';
import { WINDOW_HEIGHT, WINDOW_WIDTH } from 'services/PlatformService';
import { useListPagination } from 'pages/Providers/ProviderList/loadMore';

import {
  getUserRatings,
  getUserRatingsProducts,
  getUserRatingsProviders,
  refreshRatingsProviders,
  ICoordinates,
  IWorkingHour,
  getUserRatingsProductsSuccess,
} from 'core';

import { useOnceCallback } from 'hooks';
import { selectUserLocation, selectUserRatings } from 'selectors';
import { ExtraPage } from 'organisms/ExtraPage';
import { ProviderCardTheme } from 'molecules/ProviderCard/ProviderCard';
import { COLORS } from 'core/constants';
import { getDistanceFromTo } from 'helpers/getProviderLocation';

interface IProps {
  navigation: StackNavigationProp<{}>;
}

interface IRating {
  score: number;
  score_counter: number;
}

interface IRatingsProvider {
  id: number;
  name: string;
  rating: IRating;
  likes: number;
  favorite: boolean;
  locationName: string;
  workingHoursCurrentInfo: IWorkingHoursCurrentInfo;
  workingHours: IWorkingHour[];
  preparation_time: string;
  backgroundImage: string;
  user_rating: number;
  coordinates: ICoordinates;
  preparationTime: string;
}

export enum RatingsStatus {
  Products = 'Products',
  Providers = 'Providers',
}

export const Ratings = ({ navigation }: IProps) => {
  const { t } = useTranslation('ratings');
  const dispatch = useDispatch();

  const { providers, pageProviders, totalPagesProviders, refreshing, isLoading } = useSelector(selectUserRatings);

  useEffect(() => {
    dispatch(getUserRatings());
  }, [dispatch]);

  const onLoadingMoreProviders = useCallback(() => {
    dispatch(getUserRatingsProviders({ page: pageProviders + 1, pageInState: pageProviders }));
  }, [dispatch, pageProviders]);

  const paginationProviders = useListPagination({
    error: null,
    onLoadingMore: onLoadingMoreProviders,
    currentPage: pageProviders,
    totalPages: totalPagesProviders,
  });

  const goBackHandler = useOnceCallback(() => {
    navigation.goBack();
    navigation.dispatch(DrawerActions.openDrawer());
  });

  const onRefreshProviders = () => {
    dispatch(refreshRatingsProviders({ refreshing: true, page: 0 }));
  };

  const flatListStyles = {
    paddingTop: 32,
    paddingBottom: 70,
  };

  const providersConfig = {
    title: t('No rated shops'),
    text: t(`You didn't rate any favorite shops`),
    icon: EIconsNames.emptyRatedProviders,
    width: 125,
    height: 124,
  };

  const onPress = useCallback(
    item => () => {
      if (item.can_be_rated) {
        navigation.navigate('RateOrder', {
          orderID: item.id,
          orderProducts: item.order_items,
          providerID: item.provider_id,
          providerLogo: item.providerIconUrl,
          providerName: item.shop_name,
          backgroundImage: item.backgroundImage,
          status: undefined,
        });
        return;
      }
      requestAnimationFrame(() => dispatch(getUserRatingsProductsSuccess({ products: null })));

      requestAnimationFrame(() =>
        dispatch(getUserRatingsProducts({ page: 0, pageInState: 0, providerId: item.provider_id })),
      );

      navigation.navigate('RatingsProducts', { provider: item });
    },
    [],
  );

  const userCoordinates = useSelector(selectUserLocation);

  return (
    <>
      <StatusBar barStyle="light-content" />
      <RatingsContainer>
        <ScreenHeader text={t('Ratings')} onPress={goBackHandler}>
          <Icon name={EIconsNames.arrow} width={24} height={24} />
        </ScreenHeader>

        <RatingsWrapper>
          <RatingsListContainer>
            {!isLoading ? (
              <>
                {Boolean(providers && providers.length) ? (
                  <RatingsList
                    {...paginationProviders}
                    contentContainerStyle={flatListStyles}
                    showsVerticalScrollIndicator={false}
                    data={providers}
                    keyExtractor={item => String(`${item.provider_id}_${Math.random()}`)}
                    refreshControl={
                      <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefreshProviders}
                        tintColor={COLORS.charcoalMedium}
                        progressBackgroundColor={COLORS.charcoalMedium}
                      />
                    }
                    renderItem={({ item, index }: { item: IRatingsProvider; index: number }) => {
                      const coordinates = item.coordinates?.coordinates;

                      const distance =
                        coordinates &&
                        userCoordinates &&
                        userCoordinates?.latitude !== 0 &&
                        userCoordinates?.longitude !== 0
                          ? getDistanceFromTo(
                              [userCoordinates?.latitude, userCoordinates?.longitude],
                              [coordinates[1], coordinates[0]],
                            )
                          : null;
                      return (
                        <ProviderCard
                          {...item}
                          mode={ProviderCardTheme.ratings}
                          distance={distance}
                          onPress={onPress(item)}
                        />
                      );
                    }}
                  />
                ) : (
                  <ExtraPage
                    title={providersConfig.title}
                    text={providersConfig.text}
                    icon={providersConfig.icon}
                    width={providersConfig.width}
                    height={providersConfig.height}
                  />
                )}
              </>
            ) : (
              <Wrapper>
                <ActivityIndicator size="large" color={'black'} />
              </Wrapper>
            )}
          </RatingsListContainer>
        </RatingsWrapper>
      </RatingsContainer>
    </>
  );
};

const RatingsContainer = styled(View)`
  height: 100%;
`;

const RatingsListContainer = styled(View)`
  width: 100%;
  height: ${hp(100)};
  padding-bottom: 30px;
`;

const RatingsList = styled(FlatList)``;

const RatingsWrapper = styled(View)`
  width: ${WINDOW_WIDTH};
  align-items: center;
  min-height: ${WINDOW_HEIGHT};
`;

const Wrapper = styled(View)`
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: center;
  background-color: ${COLORS.eggWhite};
`;

const HeaderWrapper = styled(View)`
  background: ${COLORS.tabasco};
`;
