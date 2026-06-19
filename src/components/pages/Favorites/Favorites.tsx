import React, { useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { View, StatusBar, ActivityIndicator, RefreshControl, FlatList } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackNavigationProp } from '@react-navigation/stack';
import { useDispatch, useSelector } from 'react-redux';
import { heightPercentageToDP } from 'react-native-responsive-screen';
import Animated from 'react-native-reanimated';
import { DrawerActions } from '@react-navigation/native';

import { WINDOW_WIDTH, WINDOW_HEIGHT } from 'services/PlatformService';
import { Icon, EIconsNames } from 'atoms';
import { ScreenHeader, ProviderCard } from 'molecules';

import { getUserFavorites, IFavoritesProvider, getMoreFavoritesProviders, addToProviderFavorites } from 'core';

import { selectUserFavorites } from 'selectors';
import { useListPagination } from 'pages/Providers/ProviderList/loadMore';
import { useOnceCallback } from 'hooks';
import { ExtraPage } from 'organisms/ExtraPage';
import { COLORS } from 'core/constants';
import { ProviderCardTheme } from 'molecules/ProviderCard/ProviderCard';
import { hapticFeedbackService } from 'services/HapticFeedbackService';

interface IProps {
  navigation: StackNavigationProp<{}>;
}

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);

export const Favorites = ({ navigation }: IProps) => {
  const { t } = useTranslation('favorites');
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getUserFavorites());
  }, [dispatch]);

  const { providers, pageProviders, totalPagesProviders, refreshing, isLoading } = useSelector(selectUserFavorites);

  const onLoadingMoreProviders = useCallback(() => {
    dispatch(getMoreFavoritesProviders({ page: pageProviders + 1, pageInState: pageProviders }));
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

  const onRefreshProviders = useCallback(() => {
    dispatch(getUserFavorites(false));
  }, [dispatch]);

  const providersConfig = {
    title: t('No favorite shops'),
    text: t(`You didn't add any favorite shops`),
    icon: EIconsNames.emptyFavoriteProviders,
    width: 125,
    height: 124,
  };

  const addToFavorites = useCallback(
    (id: number, favorite: boolean) => () => {
      hapticFeedbackService.notificationSuccess();

      dispatch(addToProviderFavorites({ id, favorite, categoryName: 'Favorites' }));
    },
    [],
  );

  const onPress = useCallback(
    item => () => {
      navigation.navigate('Provider', item);
    },
    [],
  );

  return (
    <>
      <StatusBar barStyle="light-content" />
      <FavoritesContainer>
        <ScreenHeader text={t('Favorites')} onPress={goBackHandler} transparent>
          <Icon name={EIconsNames.arrow} width={24} height={24} />
        </ScreenHeader>

        <FavoritesWrapper>
          <FavoritesListContainer>
            {!isLoading ? (
              <>
                {providers && providers.length ? (
                  <FavoritesList
                    {...paginationProviders}
                    contentContainerStyle={{ paddingTop: 32, paddingBottom: 70 }}
                    showsVerticalScrollIndicator={false}
                    data={providers}
                    keyExtractor={item => String(item.id)}
                    refreshControl={
                      <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefreshProviders}
                        tintColor={COLORS.charcoalMedium}
                        progressBackgroundColor={COLORS.charcoalMedium}
                      />
                    }
                    renderItem={({ item }: { item: IFavoritesProvider; index: number }) => {
                      return (
                        <ProviderCard
                          {...item}
                          mode={ProviderCardTheme.favorites}
                          addToFavorites={addToFavorites(item.id, item.favorite)}
                          onPress={onPress(item)}
                        />
                      );
                    }}
                    showsHorizontalScrollIndicator={false}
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
          </FavoritesListContainer>
        </FavoritesWrapper>
      </FavoritesContainer>
    </>
  );
};

const FavoritesContainer = styled(View)`
  height: 100%;
`;

const FavoritesListContainer = styled(View)`
  width: ${WINDOW_WIDTH - 32};
  align-self: center;
  border-radius: 12px;
  height: ${heightPercentageToDP(100)};
  padding-bottom: 30px;
`;

const FavoritesList = styled(AnimatedFlatList)``;

const FavoritesWrapper = styled(View)`
  flex: 1;
  width: ${WINDOW_WIDTH};
  align-items: center;
  min-height: ${WINDOW_HEIGHT};
`;

const Wrapper = styled(View)`
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: center;
`;

const HeaderWrapper = styled(View)`
  background: ${COLORS.tabasco};
`;
