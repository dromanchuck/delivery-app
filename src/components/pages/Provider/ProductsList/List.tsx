import React, { RefObject, ReactNode, useCallback, useRef } from 'react';

import Animated, {
  Extrapolate,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { NativeSyntheticEvent, NativeScrollEvent, SectionList, RefreshControl, LogBox } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { createNativeWrapper } from 'react-native-gesture-handler';

import { showProductsRefreshing, refreshProductList } from 'core';
import { selectIsCartIndicatorVisible, selectIsRefreshing, selectProductsCategories } from 'selectors';

import { PROVIDER_IMAGE_HEIGHT, SMALL_HEADER_HEIGHT } from '../constants';

import { ProductCard } from 'molecules';
import { COLORS } from 'core/constants';
import { isAndroid, isIOS } from 'services/PlatformService';
import { Header } from './Header';
import { FOOTER_HEIGHT, ListFooter } from './ListFooter';

interface IProps {
  providerId: number;
  scrollY: Animated.SharedValue<number>;
  scrollViewRef: RefObject<any>;
  children: ReactNode;
  showAllIncompatibleMessage: boolean;
  allScrollHeight: number;
}

LogBox.ignoreAllLogs();
const AnimatedSectionList = Animated.createAnimatedComponent(createNativeWrapper(SectionList));

const keyExtractor = (item: any) => String(item.id);

export const List = ({
  providerId,
  scrollY,
  scrollViewRef,
  children,
  showAllIncompatibleMessage,
  allScrollHeight = 0,
}: IProps) => {
  const onScroll = useAnimatedScrollHandler(
    event => {
      scrollY.value = event.contentOffset.y;
    },
    [scrollY],
  );

  const isRefreshing = useSelector(selectIsRefreshing);
  const dispatch = useDispatch();
  const isCartVisible = useSelector(selectIsCartIndicatorVisible);
  const ref: RefObject<{ isVisible: boolean; show: () => void; hide: () => void }> = useRef(null);

  const { categories, products, isShowAllProducts } = useSelector(selectProductsCategories);

  const onRefresh = () => {
    dispatch(showProductsRefreshing(true));
    dispatch(refreshProductList({ providerId }));
  };

  const onScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (event.nativeEvent.contentOffset.y < -150) {
      onRefresh();

      return;
    }

    if (ref?.current?.isVisible) {
      ref?.current?.hide();
    }
  };

  const categoriesData = categories.map((category, index) => {
    const currentProducts = products[category.name];

    const data = isShowAllProducts
      ? currentProducts
      : currentProducts.filter((product: any) => {
          return (
            (Boolean(product?.custom_fields?.ingredients.length) &&
              product?.custom_fields?.ingredients?.every(({ client_compatible }) => client_compatible)) ||
            !product?.custom_fields?.ingredients.length
          );
        });
    return { ...category, data, index };
  });

  const renderItem = useCallback(({ item, section }) => {
    return <ProductCard categoryName={section.name} id={item.id} />;
  }, []);

  const renderSectionHeader = useCallback(({ section }: { section: any; index: number }) => {
    if (!section?.data.length) {
      return null;
    }
    return (
      <Header
        categoryName={section?.name}
        isFirst={section.index === 0}
        categoryImg={section?.icon_url}
        description={section?.description}
      />
    );
  }, []);

  const { bottom } = useSafeAreaInsets();

  const contentContainerStyle = {
    paddingTop: PROVIDER_IMAGE_HEIGHT,
    paddingBottom: isCartVisible ? bottom + 50 : 0,
    zIndex: 300,
  };

  const footerStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: interpolate(
            scrollY.value,
            [allScrollHeight, allScrollHeight + FOOTER_HEIGHT - 70],
            [FOOTER_HEIGHT, isCartVisible ? -70 : 0],
            Extrapolate.CLAMP,
          ),
        },
      ],
    };
  }, [scrollY]);

  return (
    <>
      {isIOS ? (
        <Footer style={footerStyle}>
          <ListFooter ref={ref} />
        </Footer>
      ) : null}
      <AnimatedSectionList
        ref={scrollViewRef}
        contentContainerStyle={contentContainerStyle}
        keyExtractor={keyExtractor}
        ListHeaderComponent={<>{children}</>}
        sections={showAllIncompatibleMessage ? [] : categoriesData}
        renderSectionHeader={renderSectionHeader}
        renderItem={renderItem}
        onScroll={onScroll}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScrollEndDrag={onScrollEnd}
        stickySectionHeadersEnabled={false}
        onScrollToIndexFailed={() => true}
        onEndReached={(event: any) => {
          if (event.distanceFromEnd > -195) {
            !ref?.current?.isVisible && ref?.current?.show();
          }
        }}
        onEndReachedThreshold={isIOS ? -0.2 : 0.5}
        refreshControl={
          isAndroid && (
            <RefreshControl
              progressViewOffset={SMALL_HEADER_HEIGHT - 20}
              refreshing={isRefreshing}
              onRefresh={onRefresh}
              tintColor={COLORS.charcoalMedium}
              progressBackgroundColor={COLORS.charcoalMedium}
            />
          )
        }
        initialNumToRender={1}
        maxToRenderPerBatch={10}
        windowSize={50}
      />
    </>
  );
};

const Footer = styled(Animated.View)`
  position: absolute;
  bottom: 0;
  width: 100%;
  align-items: center;
`;
