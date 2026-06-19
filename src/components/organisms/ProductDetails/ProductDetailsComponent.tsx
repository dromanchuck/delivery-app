import React, { useMemo, useEffect, useState, useRef, useCallback, useContext, RefObject } from 'react';
import styled from 'styled-components';
import { Text, View, StyleSheet } from 'react-native';
import { ScrollView, TouchableOpacity } from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

import { defaultProduct } from 'assets/img';
import { FadeTransition, Icon, EIconsNames, LikeButton } from 'atoms';
import { IExtraGroup } from 'core';
import { ModificationAccordionList } from 'organisms/ModificationAccordionList';
import { ColorModes, Tags, CartField, ScreenHeader } from 'molecules';
import { IGetCaloriesDayPortionFunc, IGetNutritionDayPortionFunc } from 'core/selectors';
import { isIOS, SCREEN_HEIGHT, SCREEN_WIDTH } from 'services/PlatformService';
import { getFontFamily } from 'services/FontService';
import { validateProductWithExtra } from 'helpers/cart';
import { COLORS } from 'core/constants';
import { ProductDetailsContext } from 'pages/Product/Product';
import { IRating } from 'core/types';
import { useMountState } from 'hooks';

import { CustomFields } from './CustomFields';
import { getAnimatedValues } from './animations';
import { headerHeight } from './constants';
import { EmptyCustomFields } from './EmptyCustomFields';
import { IngredientsAlert } from './IngredientsAlert';

interface IProps {
  background_url: string;
  isGuest: boolean;
  isCart: boolean;
  favorite: boolean;
  productName: string;
  rating: IRating;
  likes: number;
  customFields: any; //@TODO
  description: string;
  productId: number;
  hasCaloriesInfo: boolean;
  serving_size: number;
  serving_size_unit: any;
  calories: any;
  phone: string;
  extraGroups: IExtraGroup[];
  defaultExtras?: IExtraGroup[];
  is_available_for_customer_package: boolean;
  is_available_for_julienne_vessels: boolean;
  isDeliveryCartCurrentShop: boolean;
  onLikePress: () => void;
  goBack: () => void;
  onSettingsPress: () => void;
  getNutritionDayPortion: IGetNutritionDayPortionFunc;
  getCaloriesDayPortion: IGetCaloriesDayPortionFunc;
}

const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);

export const ProductDetailsComponent = ({
  background_url,
  isGuest,
  isCart,
  favorite,
  productName,
  rating,
  likes,
  customFields,
  description,
  productId,
  hasCaloriesInfo,
  serving_size,
  serving_size_unit,
  calories,
  phone,
  extraGroups,
  defaultExtras,
  is_available_for_customer_package,
  is_available_for_julienne_vessels,
  isDeliveryCartCurrentShop,
  goBack,
  onLikePress,
  onSettingsPress,
  getNutritionDayPortion,
  getCaloriesDayPortion,
}: IProps) => {
  const { t } = useTranslation('productDetailes');

  const [startOffset, setStartOffset] = useState(0);
  const scrollY = useMemo(() => new Animated.Value(0), []);
  const { headerTranslateY, imageTranslateY, imageScale } = useMemo(() => getAnimatedValues(scrollY), [scrollY]);
  const insets = useSafeAreaInsets();
  const [offsets, setOffsets] = useState<number[]>(extraGroups?.map(_item => 0) || []);
  const ref: RefObject<typeof AnimatedScrollView> = useRef(null);
  const isMounted = useMountState();

  const context = useContext(ProductDetailsContext);
  const { showRequired, selectedExtras } = context;

  useEffect(() => {
    if (showRequired) {
      const isExtraExists = Boolean(extraGroups?.length);
      const { validationArr } = validateProductWithExtra(selectedExtras, extraGroups, isExtraExists);

      const notValidIndex = validationArr.findIndex(isExtraValid => isExtraValid === false);

      setTimeout(() => {
        ref.current?.getNode()?.scrollTo({ y: offsets[notValidIndex] + startOffset, animated: true });
      }, 0);
    }
  }, [showRequired]);

  const onMeasurement = useCallback(
    (index: number, offset: number) => {
      const newOffests = offsets.slice();
      newOffests[index] = offset;

      setOffsets(newOffests);
    },
    [offsets, setOffsets],
  );

  const onScroll = Animated.event([
    {
      nativeEvent: {
        contentOffset: {
          y: scrollY,
        },
      },
    },
  ]);

  const onLayout = useCallback(
    ({ nativeEvent: { layout } }) => {
      setStartOffset(layout.y);
    },
    [setStartOffset],
  );

  const hasImage = Boolean(background_url);
  const canOwnDishes =
    is_available_for_customer_package && !is_available_for_julienne_vessels && !isDeliveryCartCurrentShop;

  return (
    <Container>
      <ProductDetailsContainer
        ref={ref}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        onScroll={onScroll}
        contentContainerStyle={{
          paddingBottom: 100,
          paddingTop: hasImage ? headerHeight - insets.top : 35,
        }}>
        <Wrapper>
          <ProductInfo>
            <ProductName>{productName} </ProductName>
            <ProductRating>
              {rating && (
                <Tags
                  colorMode={ColorModes.dark}
                  score={rating.score}
                  scoreCounter={rating.score_counter}
                  likes={likes}
                  tagItemStyle={{ paddingRight: 20 }}
                />
              )}
            </ProductRating>
            {description ? (
              <ProductDescription>
                <DescriptionText>{description}</DescriptionText>
              </ProductDescription>
            ) : null}
          </ProductInfo>

          {canOwnDishes && (
            <>
              <HintLine />
              <CartField
                iconName={EIconsNames.ownPackaging}
                title={t('You can pick it up in your own dish')}
                subtitle={''}
                hideDivider
                rightChild={<></>}
                iconSize={{
                  width: 24,
                  height: 24,
                }}
              />
              <HintLine />
            </>
          )}
          {is_available_for_julienne_vessels && (
            <>
              <HintLine />
              <CartField
                iconName={EIconsNames.juliennePackaging}
                title={t('Great, available in reusable dishes!')}
                subtitle={''}
                hideDivider
                rightChild={<></>}
                iconSize={{
                  width: 24,
                  height: 24,
                }}
              />
              <HintLine />
            </>
          )}

          {Boolean(customFields) && <IngredientsAlert customFields={customFields} />}
          {isMounted ? (
            <ModificationWrapper onLayout={onLayout}>
              <ModificationAccordionList
                productId={productId}
                isCart={isCart}
                onMeasurement={onMeasurement}
                selectedExtras={defaultExtras || []}
              />
            </ModificationWrapper>
          ) : null}

          {Boolean(
            customFields &&
              (customFields?.ingredients?.length ||
                customFields?.nutrition?.length ||
                customFields?.additives?.length ||
                hasCaloriesInfo),
          ) && (
            <CustomFields
              getCaloriesDayPortion={getCaloriesDayPortion}
              getNutritionDayPortion={getNutritionDayPortion}
              customFields={{ ...customFields, serving_size, serving_size_unit, calories }}
              phone={phone}
              onSettingsPress={onSettingsPress}
            />
          )}
          <EmptyCustomFields
            hasCaloriesInfo={Boolean(typeof calories === 'number')}
            customFields={customFields}
            phone={phone}
            isTopLine={false}
          />
          <Footer />
        </Wrapper>
      </ProductDetailsContainer>
      {hasImage && (
        <ProductImageWrapper style={{ transform: [{ translateY: imageTranslateY }] }}>
          <ProductImage
            style={{ transform: [{ scaleY: imageScale, scaleX: imageScale }] }}
            source={background_url ? { uri: background_url } : defaultProduct}
          />
        </ProductImageWrapper>
      )}

      <TopBar style={{ top: insets.top + 10 }}>
        <CloseBtn activeOpacity={0.8} onPress={goBack}>
          <CloseContainer>
            <Icon name={EIconsNames.arrow} width={24} height={24} />
          </CloseContainer>
        </CloseBtn>
        <RightButtons>
          {!isGuest && !isCart && (
            <FavoriteButton onPress={onLikePress} activeOpacity={0.8}>
              <LikeButton isLiked={favorite} width={20} height={18} />
            </FavoriteButton>
          )}
        </RightButtons>
      </TopBar>
      <ScreenHeader
        style={[styles.header, { transform: [{ translateY: headerTranslateY }] }]}
        text={productName}
        onPress={goBack}
        rightButton={
          !isGuest && !isCart ? (
            <Like onPress={onLikePress}>
              <LikeWrapper>
                <LikeButton isLiked={favorite} color={COLORS.eggWhite} width={40} height={18} />
              </LikeWrapper>
            </Like>
          ) : (
            <Like activeOpacity={0} />
          )
        }>
        <Icon name={EIconsNames.arrow} width={24} height={24} />
      </ScreenHeader>
    </Container>
  );
};

const styles = StyleSheet.create({
  header: {
    zIndex: 100,
    width: '100%',
    position: 'absolute',
    top: 0,
  },
});

const ProductDetailsContainer = styled(AnimatedScrollView)`
  position: relative;
  width: 100%;
  align-self: center;
`;

const Wrapper = styled(Animated.View)`
  padding-bottom: 130;
  height: 200%;
  min-height: 100%;
`;

const RightButtons = styled(View)`
  flex-direction: row;
`;

const ProductImageWrapper = styled(Animated.View)`
  width: 100%;
  height: ${headerHeight};
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
`;

const ProductInfo = styled(Animated.View)`
  padding: 58px 16px 25px 16px;
`;

const ProductName = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 36px;
  line-height: 48px;
  color: ${COLORS.charcoal};
`;

const ProductRating = styled(View)``;

const ProductDescription = styled(View)`
  padding: 24px 0 0 0;
`;

const DescriptionText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  color: ${COLORS.charcoal};
  font-size: 16px;
  line-height: 24px;
`;

const TopBar = styled(Animated.View)`
  flex-direction: row;
  width: 100%;
  justify-content: space-between;
  z-index: 10;
  padding-left: 15;
  padding-right: 15;
  position: absolute;
`;

const IconWrapper = styled(TouchableOpacity)`
  width: 40;
  height: 40;
  align-items: center;
  justify-content: center;
  background: ${COLORS.charcoal};
  border-radius: 100;
`;

const FavoriteButton = styled(IconWrapper)``;

const CloseBtn = styled(IconWrapper)``;

const ProductImage = styled(Animated.Image)`
  width: 100%;
  height: ${headerHeight};
`;

const Like = styled(TouchableOpacity)``;

const LikeWrapper = styled(View)`
  height: 100%;
  width: 100%;
  align-items: center;
  justify-content: center;
`;

const ModificationWrapper = styled(FadeTransition)`
  width: 100%;
`;

const Container = styled(SafeAreaView)`
  width: ${SCREEN_WIDTH};
  height: ${isIOS ? SCREEN_HEIGHT : SCREEN_HEIGHT - 150};
  align-items: center;
`;

const CloseContainer = styled(View)`
  position: absolute;
  left: 10;
`;

const HintLine = styled(View)`
  background: ${COLORS.lightGray};
  width: 100%;
  height: 8px;
  border-top-width: 1px;
  border-bottom-width: 1px;
  border-color: ${COLORS.divider};
`;

const Footer = styled(View)`
  height: 100%;
  width: 100%;
  background: ${COLORS.lightGray};
  border-top-width: 1px;
  border-color: ${COLORS.divider};
`;
