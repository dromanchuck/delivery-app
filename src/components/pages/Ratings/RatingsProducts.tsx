import React, { useCallback, useEffect } from 'react';
import styled from 'styled-components';
import { View, StatusBar } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { FlatList, TouchableOpacity } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/core';
import { heightPercentageToDP } from 'react-native-responsive-screen';
import { showMessage } from 'react-native-messages';

import { ScreenHeader, ProviderCard } from 'molecules';
import { Icon, EIconsNames } from 'atoms';
import { WINDOW_WIDTH } from 'services/PlatformService';

import { useListPagination } from 'pages/Providers/ProviderList/loadMore';

import { getUserRatingsProducts, refreshRatingsProducts } from 'core';
import { useOnceCallback } from 'hooks';
import { selectUserLocation, selectUserRatings } from 'selectors';
import { ExtraPage } from 'organisms/ExtraPage';
import { prepareProducts } from './helpers';
import { IRateProduct, setIsInactiveShop } from 'core/reducers/UserRatingsReducer';

import { TypesOfMessages } from 'core/types';
import { ProviderCardTheme } from 'molecules/ProviderCard/ProviderCard';
import { ProductCardRatings } from 'molecules/ProductCard/ProductCardRatings';
import { getDistanceFromTo } from 'helpers/getProviderLocation';
import { flashMessageService } from 'services/FlashMessageService';

interface IProps {
  route: any;
}

export enum RatingsStatus {
  Products = 'Products',
  Providers = 'Providers',
}

const flatListStyles = {
  paddingTop: 0,
  paddingBottom: 100,
};

const preloaderRatio = 375 / 543;

export const RatingsProducts = ({ route: { params } }: IProps) => {
  const { t } = useTranslation('ratings');
  const navigation = useNavigation();

  const dispatch = useDispatch();
  const { provider } = params;

  const {
    infoStopAcceptingOrders: { ordersStopped },
  } = provider;

  const { products, pageProducts, totalPagesProducts, refreshing, isLoadingProducts, isInactiveShop } = useSelector(
    selectUserRatings,
  );
  const preparedProducts = products ? prepareProducts(products as IRateProduct[]) : [];

  const onLoadingMoreProducts = useCallback(() => {
    dispatch(getUserRatingsProducts({ page: pageProducts + 1, pageInState: pageProducts }));
  }, [dispatch, pageProducts]);

  const paginationProducts = useListPagination({
    error: null,
    onLoadingMore: onLoadingMoreProducts,
    currentPage: pageProducts,
    totalPages: totalPagesProducts,
  });

  const onRefreshProducts = useCallback(() => {
    dispatch(refreshRatingsProducts({ refreshing: true, page: 0, providerId: provider.provider_id }));
  }, [dispatch, provider.provider_id]);

  const goBackHandler = useOnceCallback(navigation.goBack);

  const productsConfig = {
    title: t('No rated products'),
    text: t("You didn't rate any favorite products"),
    icon: EIconsNames.emptyRatedProducts,
    width: 130,
    height: 130,
  };

  const onPressHandler = (product: IRateProduct) => () => {
    navigation.navigate('Products', {
      productId: product.id,
      ...product,
    });
  };

  useEffect(() => {
    requestAnimationFrame(() => {
      if (isInactiveShop) {
        navigation.navigate('Ratings');

        flashMessageService.showErrorMessage({ text: t('Selected shop is currently unavailable') });

        dispatch(setIsInactiveShop(false));
      }
    });
    return () => {};
  }, [dispatch, isInactiveShop, navigation, t]);

  const userCoordinates = useSelector(selectUserLocation);
  const coordinates = provider.coordinates?.coordinates;

  const distance =
    coordinates && userCoordinates && userCoordinates?.latitude !== 0 && userCoordinates?.longitude !== 0
      ? getDistanceFromTo([userCoordinates?.latitude, userCoordinates?.longitude], [coordinates[1], coordinates[0]])
      : null;

  return (
    <>
      <StatusBar barStyle="light-content" />
      <RatingsContainer>
        <ScreenHeader text={provider.name} onPress={goBackHandler}>
          <Icon name={EIconsNames.arrow} width={24} height={24} />
        </ScreenHeader>
        <RatingsWrapper>
          <RatingsListContainer>
            {!isLoadingProducts || provider ? (
              <View style={{ height: '100%' }}>
                {(products && products.length) || provider ? (
                  <RatingsList
                    {...paginationProducts}
                    contentContainerStyle={flatListStyles}
                    showsVerticalScrollIndicator={false}
                    refreshing={refreshing}
                    onRefresh={onRefreshProducts}
                    data={preparedProducts ? [{ ...provider, distance }, ...preparedProducts] : [provider]}
                    keyExtractor={(item: IRateProduct) => String(item.id)}
                    renderItem={({ item, index }: { item: IRateProduct; index: number }) => {
                      return index === 0 && provider ? (
                        <>
                          <Provider>
                            <TouchableOpacity
                              onPress={() => {
                                navigation.navigate('Provider', { ...provider, id: provider.provider_id, distance });
                                return;
                              }}>
                              <ProviderCard {...item} mode={ProviderCardTheme.ratings} distance={distance} />
                            </TouchableOpacity>
                          </Provider>
                          {provider && index === 0 && !(products && products.length) && (
                            <Wrapper>
                              <Icon
                                name={EIconsNames.preloaderRatingsProducts}
                                height={WINDOW_WIDTH / preloaderRatio}
                                width={WINDOW_WIDTH}
                              />
                            </Wrapper>
                          )}
                        </>
                      ) : (
                        <ProductCardRatings
                          {...item}
                          ordersStopped={ordersStopped}
                          onPressHandler={onPressHandler(item)}
                        />
                      );
                    }}
                  />
                ) : (
                  <ExtraPage {...productsConfig} />
                )}
              </View>
            ) : (
              <Wrapper>
                <Icon
                  name={EIconsNames.preloaderRatingsProducts}
                  height={WINDOW_WIDTH / preloaderRatio}
                  width={WINDOW_WIDTH}
                />
              </Wrapper>
            )}
          </RatingsListContainer>
        </RatingsWrapper>
      </RatingsContainer>
    </>
  );
};

const RatingsContainer = styled(View)``;

const RatingsListContainer = styled(View)`
  height: ${heightPercentageToDP(100)};
  padding-bottom: 30px;
`;

const RatingsList = styled(FlatList)`
  padding-top: 10;
`;

const RatingsWrapper = styled(View)`
  align-items: center;
`;

const Wrapper = styled(View)`
  width: 100%;
`;

const Provider = styled(View)`
  padding-top: 24px;
`;
