import React, { useCallback, useRef, createContext } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components';

import { RefreshControl, ScrollView } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import Animated from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { heightPercentageToDP, widthPercentageToDP } from 'react-native-responsive-screen';
import { FlatList } from 'react-native-gesture-handler';

import { IProvider, refreshProvidersList } from 'core/reducers';
import { COLORS } from 'core/constants';
import { isAndroid, isIOS } from 'services/PlatformService';
import { selectProvidersListRefreshing, selectProvidersByCategory } from 'selectors';
import { EIconsNames, InfoScreen } from 'atoms';

import { useListPagination } from './loadMore';
import { renderItem } from './ProviderListItem';
import { RatingReminder } from './RatingReminder';
import { VesselReminder } from './VesselReminder';

export interface IProviderList {
  navigation: StackNavigationProp<{ EmailForm: undefined; Providers: undefined; Provider: IProvider }, 'EmailForm'>;
  route: { name: string; params: any };
}
interface IProps extends IProviderList {
  scrollY: Animated.Node<number>;
}

const keyExtractor = ({ id }: any) => {
  return String(id);
};

export const ProviderListContext = createContext('');

export const ProviderList = ({ route: { name: routeName } }: IProps) => {
  const dispatch = useDispatch();
  const isRefreshing = useSelector(selectProvidersListRefreshing);
  const currentProviders = useSelector(selectProvidersByCategory(routeName));
  const { t } = useTranslation('providersList');

  const ref = useRef(null);

  const { providers, page, totalPages, totalElements } = currentProviders || {
    providers: [],
    page: 0,
    totalPages: 0,
    totalElements: 0,
  };

  const title = t('No favorites'),
    text = t("You haven't added anything to your favorites yet"),
    icon = EIconsNames.noFavorites;

  const onRefresh = useCallback(() => {
    if (routeName !== 'No providers' && routeName !== 'No locations') {
      dispatch(refreshProvidersList({ categoryName: routeName, page: 0, showRefresh: true }));
    }
  }, [routeName, dispatch]);

  const onLoadingMore = useCallback(() => {
    if (routeName !== 'No providers' && routeName !== 'No locations') {
      dispatch(
        refreshProvidersList({ categoryName: routeName, page: page + 1, pageInState: page, showRefresh: false }),
      );
    }
  }, [dispatch, page, routeName]);

  const pagination = useListPagination({
    error: null,
    onLoadingMore,
    currentPage: totalElements === providers.length ? totalPages : page,
    totalPages,
  });

  const renderItemHandler = useCallback(() => renderItem(), []);

  return (
    <ProviderListContext.Provider value={routeName}>
      <FlatList
        ref={ref}
        {...pagination}
        ListHeaderComponent={
          <>
            {providers?.length ? (
              <>
                <RatingReminder />
                <VesselReminder />
              </>
            ) : null}
          </>
        }
        ListEmptyComponent={
          <InfoScreenWrapper scrollEnabled={false}>
            <InfoScreen
              title={title}
              text={text}
              icon={icon}
              isPositionCenter={true}
              width={widthPercentageToDP(100)}
              height={heightPercentageToDP(20.5)}
            />
          </InfoScreenWrapper>
        }
        data={providers}
        initialNumToRender={3}
        renderItem={renderItemHandler()}
        keyExtractor={keyExtractor}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor={COLORS.charcoalMedium}
            progressBackgroundColor={COLORS.charcoalMedium}
          />
        }
        contentContainerStyle={{ paddingTop: 20 }}
        removeClippedSubviews={isAndroid ? true : undefined}
      />
    </ProviderListContext.Provider>
  );
};

const InfoScreenWrapper = styled(ScrollView)`
  width: 100%;
  padding-top: ${isIOS ? 200 : 100};
`;
