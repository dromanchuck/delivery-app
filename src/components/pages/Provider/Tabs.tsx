import React, { useState, RefObject, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { Text, View, TouchableHighlight } from 'react-native';
import { FlatList, TouchableWithoutFeedback } from 'react-native-gesture-handler';

import Animated, { useAnimatedRef } from 'react-native-reanimated';
import { useDispatch, useSelector } from 'react-redux';
import { heightPercentageToDP, widthPercentageToDP } from 'react-native-responsive-screen';
import { useTranslation } from 'react-i18next';

import { Icon, EIconsNames, InfoScreen } from 'atoms';
import { IInfoStopAcceptingOrders } from 'core/types';
import { ICategories } from 'core';
import { setIsShowAllProducts } from 'core/reducers/ProductsReducer';
import { CartField, IProviderInfo, ProviderInfo } from 'molecules';
import { selectProductsCategories } from 'core/selectors';
import { isIOS, SCREEN_WIDTH } from 'services/PlatformService';
import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';
import { ProviderCardTheme } from 'molecules/ProviderCard/ProviderCard';
import { getProductsHeight } from 'helpers/products';

import { CATEGORY_DESCRIPTION } from './constants';
import { List } from './ProductsList';
import { TabBar } from './TabBar';
import { Description } from './Description';
import { DeliveryField } from './DeliveryField';
import { Preloader } from './Preloader';

interface IProps {
  providerId: number;
  scrollY: Animated.SharedValue<number>;
  isLoading: boolean;
  isOfflineTerminal: boolean;
  infoStopAcceptingOrders: IInfoStopAcceptingOrders;
  categories: ICategories[];
  isShowAllProducts: boolean;
  providerInfoProps: IProviderInfo;
  description: string;
  isOpen?: boolean;
  has_delivery: boolean;
  has_dine_in: boolean;
  is_any_product_allow_julienne_package: boolean;
  is_any_product_allow_own_customer_package: boolean;
  announcement?: string;
}

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);
const offset = 72;

export const Tabs = ({
  providerId,
  scrollY,
  isOfflineTerminal,
  infoStopAcceptingOrders,
  categories,
  isOpen,
  providerInfoProps,
  description,
  isLoading,
  has_delivery,
  has_dine_in,
  is_any_product_allow_own_customer_package,
  is_any_product_allow_julienne_package,
  announcement,
}: IProps) => {
  const dispatch = useDispatch();
  const { t } = useTranslation('productsList');
  const [headerOffset, setHeaderOffset] = useState(0);

  const { isShowAllProducts, allIncompatibleProducts, hasIncompatibleProducts, products } = useSelector(
    selectProductsCategories,
  );

  const [categoryMeasurement, setCategoryMeasurement] = useState<number[]>(new Array(categories.length).fill(0));
  let scrollView: RefObject<typeof AnimatedFlatList> = useAnimatedRef();

  useEffect(() => {
    setCategoryMeasurement(
      categories.reduce((acc: number[], category, index, arr) => {
        const additionalHeight = category.description ? CATEGORY_DESCRIPTION : 0;

        if (index === 0) {
          return [...acc, headerOffset + additionalHeight];
        }

        const productsHeight = getProductsHeight(products[arr[index - 1].name]);
        const prevHeight = productsHeight + offset + additionalHeight;

        return [...acc, acc[index - 1] + prevHeight];
      }, []),
    );
  }, [categories, isShowAllProducts, setCategoryMeasurement, headerOffset]);

  const showAllProducts = useCallback(() => {
    requestAnimationFrame(() => dispatch(setIsShowAllProducts(!isShowAllProducts)));
  }, [scrollView, isShowAllProducts]);

  const { width, height, text, title } = {
    width: 108,
    height: 127,
    text: t('All products in this shop contain ingredients you don’t like'),
    title: t('No Products you like'),
  };

  const showTabBar = categories.length > 0 && categories.length === categoryMeasurement.length && !isLoading;

  const { ordersStopped } = infoStopAcceptingOrders;

  const onTabPress = useCallback(
    (index: number) => {
      scrollView?.current?.scrollToLocation({ animated: true, sectionIndex: index, itemIndex: 0, viewOffset: 140 });
    },
    [scrollView],
  );

  const onLayout = useCallback(e => setHeaderOffset(e.nativeEvent.layout.height), []);
  const showAllIncompatibleMessage = allIncompatibleProducts && !isShowAllProducts;

  const showFieldsContainer =
    is_any_product_allow_own_customer_package || is_any_product_allow_julienne_package || has_delivery || has_dine_in;

  const lastCategoryProducts = products[categories[categories.length - 1]?.name] || [];
  const lastCategoryMeasurement = categoryMeasurement[categoryMeasurement.length - 1] || 0;
  const allScrollHeight = lastCategoryMeasurement + getProductsHeight(lastCategoryProducts) - 500;

  return (
    <>
      <List
        scrollY={scrollY}
        scrollViewRef={scrollView}
        providerId={providerId}
        showAllIncompatibleMessage={showAllIncompatibleMessage}
        allScrollHeight={allScrollHeight}>
        <View onLayout={onLayout}>
          <ProviderInfoWrapper underlayColor={COLORS.charcoalLight} onPress={providerInfoProps.showWorkingHours}>
            <ProviderInfo {...providerInfoProps} fullKeywords={true} mode={ProviderCardTheme.basic} />
          </ProviderInfoWrapper>
          {announcement ? (
            <AnounceWrapper>
              <Announce>{announcement}</Announce>
            </AnounceWrapper>
          ) : null}
          {description ? <Description>{description}</Description> : null}
          {hasIncompatibleProducts && !isShowAllProducts && (
            <IncompatibleIngredients>
              <Divider />
              <Wrapper>
                <Text>
                  <IncompatibleIngredientsText>{t('someProductsHidden')}</IncompatibleIngredientsText>
                  <BtnWP onPress={showAllProducts}>
                    <HeadWrapper>
                      <BtnWrapper> {t('Show all')}</BtnWrapper>
                    </HeadWrapper>
                  </BtnWP>
                </Text>
              </Wrapper>
            </IncompatibleIngredients>
          )}
          {isOfflineTerminal && !ordersStopped && isOpen && (
            <IncompatibleIngredients>
              <Divider />
              <Wrapper>
                <IncompatibleIngredientsText>{t('The terminal is currently offline')}</IncompatibleIngredientsText>
              </Wrapper>
            </IncompatibleIngredients>
          )}
          {isOfflineTerminal && <CustomDivider />}
          {!isLoading && showFieldsContainer && (
            <FieldsContainer>
              <Separator />
              {is_any_product_allow_own_customer_package ? (
                <CartField
                  title={t('Pick up in own dishes')}
                  subtitle={t('Watch out for this icon in the menu')}
                  rightChild={<View />}
                  hideDivider={!is_any_product_allow_julienne_package && (!has_delivery || !has_dine_in)}>
                  <Icon name={EIconsNames.ownPackaging} width={24} height={24} />
                </CartField>
              ) : null}
              {is_any_product_allow_julienne_package ? (
                <CartField
                  title={t('Great, reusable dishes available')}
                  subtitle={t('Watch out for this icon in the menu')}
                  rightChild={<View />}
                  hideDivider={!(has_delivery || has_dine_in)}>
                  <Icon name={EIconsNames.juliennePackaging} width={24} height={24} />
                </CartField>
              ) : null}
              {has_delivery || has_dine_in ? <DeliveryField /> : null}
              <Separator />
            </FieldsContainer>
          )}
        </View>
        {showAllIncompatibleMessage ? (
          <InfoWrapper>
            <InfoScreen title={title} text={text} icon={EIconsNames.noProducts} width={width} height={height}>
              <TouchableWithoutFeedback onPress={showAllProducts}>
                <Btn>{t('Show all')}</Btn>
              </TouchableWithoutFeedback>
            </InfoScreen>
          </InfoWrapper>
        ) : showTabBar ? null : !isLoading && categories.length === 0 ? (
          <InfoWrapper>
            <InfoScreen
              title={t('No products')}
              text={''}
              icon={EIconsNames.noProducts}
              width={width}
              height={height}
            />
          </InfoWrapper>
        ) : (
          <Preloader />
        )}
      </List>

      {showTabBar && !showAllIncompatibleMessage && (
        <TabBar
          categories={categories}
          scrollY={scrollY}
          categoryMeasurement={categoryMeasurement}
          onTabPress={onTabPress}
        />
      )}
    </>
  );
};

const ProviderInfoWrapper = styled(TouchableHighlight)`
  margin-bottom: 16;
`;

const InfoWrapper = styled(Animated.View)`
  ${isIOS && `padding-top: ${heightPercentageToDP(10)}`}
  ${!isIOS && `padding-top: ${heightPercentageToDP(0)}`}
`;

const Btn = styled(Text)`
  color: ${COLORS.green};
  font-size: ${widthPercentageToDP(4.5)};
`;

const BtnWrapper = styled(Text)`
  color: ${COLORS.green};
  font-size: 16px;
  line-height: 24px;
  font-family: ${getFontFamily('AlegreyaSans', 700)};
`;

const BtnWP = styled(TouchableWithoutFeedback)``;

const HeadWrapper = styled(View)`
  height: 20px;
`;

const IncompatibleIngredients = styled(View)`
  padding: 16px 0;
  margin: 0 16px 0;
  border-radius: 6px;
  display: flex;
  flex-direction: row;
  align-items: flex-start;
`;

const IncompatibleIngredientsText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoal};
`;

const Wrapper = styled(View)`
  flex-direction: row;
  padding-left: 10px;
  padding-right: 16px;
  margin-top: -2px;
`;

const CustomDivider = styled(View)`
  width: 100%;
  height: 20px;
`;

const Divider = styled(View)`
  width: 2;
  height: 100%;
  background: ${COLORS.tabasco};
`;

const FieldsContainer = styled(View)``;

const Separator = styled(View)`
  width: 100%;
  height: 8;
  background: ${COLORS.lightGray};
  border-top-width: 1px;
  border-bottom-width: 1px;
  border-bottom-color: ${COLORS.divider};
  border-top-color: ${COLORS.divider};
`;

const Announce = styled(Text)`
  font-size: 16px;
  line-height: 24px;
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  color: ${COLORS.eggWhite};
`;

const AnounceWrapper = styled(View)`
  background: ${COLORS.tabasco};
  padding: 16px;
  margin-bottom: 16;
  width: ${SCREEN_WIDTH - 32};
  align-self: center;
`;
