import React, { useState, useCallback } from 'react';
import styled from 'styled-components';
import { View, SectionList, ActivityIndicator, Keyboard } from 'react-native';
import Animated from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/core';

import { FoundProviderCard } from 'molecules';
import { ISearchProvider, IProvider } from 'core';

import { getProviderLocations } from 'helpers';
import { getDistance } from 'helpers/getProviderLocation';
import { FoundProduct } from './FoundProduct';
import { COLORS } from 'core/constants';

interface IProps {
  providers: ISearchProvider[] | IProvider[];
  page: number;
  totalPages: number;
  searchText: string;
  userCoordinates: { longitude: number; latitude: number };
  nextPage: () => void;
}

interface IProviderProps {
  isEmpty: boolean;
}

const AnimatedSectionList = Animated.createAnimatedComponent(SectionList);
const keyExtractor = ({ id }: { id: number }) => String(id);

const renderFooter = (loading: boolean) => {
  if (!loading) return null;

  return (
    <View
      style={{
        paddingVertical: 20,
        borderTopWidth: 1,
        borderColor: COLORS.eggWhite,
      }}>
      <ActivityIndicator animating size="large" />
    </View>
  );
};

const contentContainerStyle = { paddingBottom: 100 };

export const FoundProvidersList = ({ providers, nextPage, page, totalPages, searchText, userCoordinates }: IProps) => {
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

  const handleLoadMore = useCallback(() => {
    if (totalPages > page + 1) {
      nextPage();
      setLoading(true);
    }

    if (totalPages <= page + 1) {
      setLoading(false);
    }
  }, [page, totalPages, nextPage, loading]);

  const onPressProductHandler = useCallback(
    (provider: ISearchProvider) => () => {
      Keyboard.dismiss();

      requestAnimationFrame(() => navigation.navigate('Provider', provider));
    },
    [navigation],
  );

  const providersWithDistance = providers.map(provider => {
    const providerDistance = provider.distance
      ? getDistance(provider.distance)
      : userCoordinates && userCoordinates?.latitude !== 0 && userCoordinates?.longitude !== 0
      ? getProviderLocations(
          [userCoordinates.latitude, userCoordinates.longitude],
          [provider.coordinates.coordinates[1], provider.coordinates.coordinates[0]],
          'kilometers',
        )
      : null;

    return {
      ...provider,
      providerDistance,
      data:
        provider?.products?.map(product => ({
          ...product,
          searchText,
        })) || [],
    };
  });

  const renderItem = useCallback(
    ({ item, index, section }) => {
      return (
        <>
          <ProviderBox>
            <FoundProduct
              {...item}
              ordersStopped={section.infoStopAcceptingOrders.ordersStopped}
              onPressProduct={onPressProductHandler(section)}
            />
          </ProviderBox>
          {section.data.length - 1 === index && <Divider />}
        </>
      );
    },
    [searchText, onPressProductHandler],
  );

  const renderSectionHeader = useCallback(({ section }: { section: ISearchProvider }) => {
    return (
      <Provider isEmpty={section?.data?.length === 0}>
        <FoundProviderCard provider={section} />
      </Provider>
    );
  }, []);

  const onScrollBeginDrag = useCallback(Keyboard.dismiss, []);

  return (
    <Container
      keyExtractor={keyExtractor}
      sections={providersWithDistance}
      renderSectionHeader={renderSectionHeader}
      renderItem={renderItem}
      showsHorizontalScrollIndicator={false}
      showsVerticalScrollIndicator={false}
      scrollEventThrottle={16}
      onEndReached={handleLoadMore}
      onEndReachedThreshold={0.5}
      ListFooterComponent={renderFooter(loading)}
      contentContainerStyle={contentContainerStyle}
      lazy={true}
      keyboardDismissMode={'on-drag'}
      keyboardShouldPersistTaps="handled"
      onScrollBeginDrag={onScrollBeginDrag}
      stickySectionHeadersEnabled={false}
    />
  );
};

const Container = styled(AnimatedSectionList)`
  width: 100%;
`;

const Provider = styled(View)<IProviderProps>`
  padding-bottom: 20;

  ${({ isEmpty }) =>
    isEmpty &&
    `
      border-bottom-color: ${COLORS.divider};
      border-bottom-width: 1;`}
`;

const Divider = styled(View)`
  height: 1px;
  width: 100%;
  background: ${COLORS.divider};
`;

const ProviderBox = styled(View)`
  padding: 0 16px 0 0;
`;
