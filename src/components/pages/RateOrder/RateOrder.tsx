import React, { useState, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

import { View, Text, Alert, ActivityIndicator } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import { WINDOW_WIDTH, WINDOW_HEIGHT } from 'services/PlatformService';
import { getFontFamily } from 'services/FontService';
import { isLastRow } from 'helpers';
import { RatingProductCard } from 'molecules';
import { Button, Rating, Icon, EIconsNames, EButtonTheme, Header } from 'atoms';
import { applyOrderRateAction, getUserRatings, initProviders, IOrderItem, IState, ratedOrderSuccessAction } from 'core';
import { selectSearchProviders, selectUserOrderHistory } from 'selectors';

import { RatedOrderSuccessModal } from 'organisms';
import { getOrderItems, setOrderItems } from 'core/reducers/OrdersReducer';
import { main } from 'assets/img';
import { COLORS } from 'core/constants';

interface IRouteParams {
  orderID: number;
  orderProducts: IOrderItem[];
  providerID: number;
  providerLogo: string;
  providerName: string;
  backgroundImage: string;
  fromPush?: boolean;
}

interface IProps {
  navigation: StackNavigationProp<{}>;
  route: { params: IRouteParams };
}

const AnimatedGradient = Animated.createAnimatedComponent(LinearGradient);

export const RateOrder = ({ navigation, route: { params } }: IProps) => {
  const { t } = useTranslation('ratings');
  const { orderID, orderProducts: products, providerName, providerID: providerId, backgroundImage, fromPush } = params;
  const orderItemsForRating = useSelector(({ orders: { orderItemsForRating } }: IState) => orderItemsForRating);

  const orderProducts = Boolean(products.length) ? products : orderItemsForRating?.products || [];
  const [pressCount, setPressCount] = useState(0);

  const { ratedOrderSuccess, error } = useSelector(selectUserOrderHistory);
  const { isLoading } = useSelector(selectSearchProviders);

  const rateProducts = orderProducts?.reduce((acc, curr) => {
    return [...acc, { orderID, rating: 0, ...curr }];
  }, []);

  const [providerRating, setProviderRating] = useState(0);
  const [productsRating, setProductsRating] = useState(rateProducts);

  const dispatch = useDispatch();

  useEffect(() => {
    if (ratedOrderSuccess) {
      setTimeout(() => {
        dispatch(ratedOrderSuccessAction({ ratedOrderSuccess: false }));

        navigation.goBack();
        dispatch(getUserRatings());
      }, 2000);
    }
  }, [ratedOrderSuccess, navigation, dispatch, error]);

  useEffect(() => {
    if (orderItemsForRating?.products.length) {
      setTimeout(() => {
        const rateProducts = orderItemsForRating?.products?.reduce((acc, curr) => {
          return [...acc, { orderID, rating: 0, ...curr }];
        }, []);

        setProductsRating(rateProducts);
      }, 500);
    }
  }, [orderID, orderItemsForRating]);

  const getOrderItemsHandler = useCallback(() => {
    if (!Boolean(products.length)) {
      dispatch(getOrderItems(orderID));
    }
  }, [dispatch, orderID, products]);

  useEffect(() => {
    getOrderItemsHandler();
  }, [getOrderItemsHandler]);

  useEffect(() => {
    if (orderItemsForRating && !orderItemsForRating?.provider?.can_be_rated) {
      Alert.alert(t('Warning'), t('Your order cannot be rated'), [
        {
          text: t('ok'),
          onPress: () => {
            navigation.goBack();

            setTimeout(() => {
              dispatch(getUserRatings());
              dispatch(setOrderItems(null));
            }, 500);
          },
        },
      ]);
    }
  }, [orderItemsForRating, orderID, t, navigation, dispatch]);

  const applyRateHandler = () => {
    const isSomeUnrated = productsRating?.some(element => element.rating === 0);

    if (isSomeUnrated || providerRating === 0) {
      Alert.alert(t('Please, rate provider and all products'));
      return;
    }

    if (pressCount === 0) {
      setPressCount(() => {
        dispatch(applyOrderRateAction({ providerRating, productsRating, orderID, providerID }));

        return 1;
      });
    }
  };

  const onPressRateProvider = (index: number) => setProviderRating(index);

  const onPressRateProduct = (pressedIndex: number, ratingValue: number) => {
    const rated = productsRating.map((product: IOrderItem, productIndex: number) => {
      return productIndex === pressedIndex ? { ...product, rating: ratingValue } : product;
    });

    setProductsRating(rated);
  };

  const goBackHandler = () => {
    if (fromPush && isLoading) {
      dispatch(initProviders());
    }
    navigation.goBack();

    dispatch(setOrderItems(null));
  };
  const insets = useSafeAreaInsets();

  const shopName = providerName || orderItemsForRating?.provider?.providerName;
  const imageUrl = backgroundImage || orderItemsForRating?.provider?.backgroundImage;
  const providerID = providerId || orderItemsForRating?.provider?.providerID;
  const shopNameText = shopName ? `${shopName}?` : '';

  return (
    <RateOrderContainer style={{ paddingTop: insets.top }}>
      <Header text={t('Rate Order')} onPress={goBackHandler}>
        <Icon name={EIconsNames.arrow} width={24} height={24} />
      </Header>

      <RateOrderWrapper contentContainerStyle={{ paddingBottom: 50 }} scrollEventThrottle={16}>
        <ProviderCard>
          <CardBg>
            <Img style={{ height: hp(27) }} source={imageUrl ? { uri: imageUrl } : main} />
            <ImageShadow
              style={{
                transform: [{ rotate: '180deg' }],
              }}
              start={{ x: 0, y: 0.6 }}
              end={{ x: 0, y: 1 }}
              colors={['rgba(36, 31, 33, 0.6)', 'rgba(36, 31, 33, 0.01)']}
            />
          </CardBg>
          <ProviderDescription>{`${t('How was your experience with ')}${shopNameText}`}</ProviderDescription>
          <RatingWrapper>
            <Rating
              readOnly={false}
              starWidth={42}
              starHeight={24}
              rating={providerRating}
              onPress={onPressRateProvider}
            />
          </RatingWrapper>
        </ProviderCard>

        <RateProductsContainer>
          {Boolean(productsRating?.length && orderProducts) ? (
            productsRating?.map((item, index) => (
              <RatingProductCard
                key={index}
                {...item}
                lastRow={isLastRow(index, orderProducts)}
                onPressRatingProduct={(ratingValue: number) => onPressRateProduct(index, ratingValue)}
              />
            ))
          ) : (
            <ActivityIndicator size="small" />
          )}
          <RatedOrderSuccessModal isVisible={ratedOrderSuccess} />
        </RateProductsContainer>
        <RateButton>
          <Button onPress={applyRateHandler} text={t('Rate')} theme={EButtonTheme.red} isFullWidth />
        </RateButton>
      </RateOrderWrapper>
    </RateOrderContainer>
  );
};

const RateOrderContainer = styled(View)`
  height: 100%;
  background-color: ${COLORS.tabasco};
  align-items: center;
`;

const RateOrderWrapper = styled(Animated.ScrollView)`
  position: relative;
  background-color: ${COLORS.eggWhite};
  width: ${WINDOW_WIDTH};
  height: ${WINDOW_HEIGHT};
`;

const ProviderCard = styled(View)`
  width: ${WINDOW_WIDTH - 32};

  padding: 84px 15px 20px;
  border-radius: 12px;
  margin-top: 24px;
  position: relative;
  align-self: center;
  position: relative;
  height: ${hp(27)};
  min-height: 210;
`;

const ProviderDescription = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 24px;
  line-height: 34px;
  color: ${COLORS.eggWhite};
  width: 300;
  text-align: left;
  margin-top: 10px;
`;

const RatingWrapper = styled(View)`
  margin-top: 12px;
  position: absolute;
  bottom: 20;
  left: 10;
`;

const RateProductsContainer = styled(View)`
  margin-top: 24px;
  width: 100%;
  border-radius: 12px;
  align-self: center;
`;

const RateButton = styled(View)`
  z-index: 10;
  margin-top: 20;
  padding: 0 16px;
  width: 100%;
`;

const CardBg = styled(View)`
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: ${WINDOW_WIDTH - 32};
`;

const Img = styled(Animated.Image)`
  background: ${COLORS.charcoal};
  width: 100%;
`;

const ImageShadow = styled(AnimatedGradient)`
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  opacity: 0.7;
  height: ${hp(27)};
`;
