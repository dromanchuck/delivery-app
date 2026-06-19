import React, { useCallback, memo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { View, ActivityIndicator, Alert } from 'react-native';

import { useNavigation } from '@react-navigation/core';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';

import { useOnceCallback } from 'hooks';
import { addToProductFavorites, removeProductFromFavorites, IProduct } from 'core/reducers';

import { selectIsGuest, selectGetNutritionDayPortion, selectGetCaloriesDayPortion } from 'selectors';
import { selectIsDeliveryCartCurrentShop } from 'core/selectors/ProductSelectors';
import { SCREENS } from 'navigation/constants';
import { hapticFeedbackService } from 'services/HapticFeedbackService';

import { ProductDetailsComponent } from './ProductDetailsComponent';

interface IProductProps extends IProduct {
  providerId: number;
  providerName: string;
  productId: number;
  isCart: boolean;
  phone: string;
  onClose?: () => void;
}

export const ProductDetails = memo(
  ({
    providerId,
    phone,
    isCart,
    defaultExtras,
    description,
    rating,
    productName,
    id,
    favorite,
    likes,
    background_url,
    custom_fields: customFields,
    serving_size,
    serving_size_unit,
    calories,
    vessel_settings,
    onClose,
    extraGroups,
  }: IProductProps) => {
    const navigation = useNavigation();

    const { t: tProduct } = useTranslation('productOptions');
    const dispatch = useDispatch();

    const isGuest = useSelector(selectIsGuest);
    const getNutritionDayPortion = useSelector(selectGetNutritionDayPortion);
    const getCaloriesDayPortion = useSelector(selectGetCaloriesDayPortion);
    const isDeliveryCartCurrentShop = useSelector(selectIsDeliveryCartCurrentShop(providerId));

    const hasCaloriesInfo = serving_size || serving_size_unit || calories;

    const addToFavorites = useCallback(() => {
      dispatch(addToProductFavorites({ productId: id, providerId }));
      hapticFeedbackService.notificationSuccess();
    }, [id, providerId, dispatch]);

    const removeFromFavorites = useCallback(() => {
      dispatch(removeProductFromFavorites({ productId: id, providerId }));
      hapticFeedbackService.notificationSuccess();
    }, [id, providerId, dispatch]);

    const onLikePress = favorite ? removeFromFavorites : addToFavorites;

    const goBackHandler = useOnceCallback(() => {
      if (onClose) {
        onClose();
      }

      navigation.goBack();
    });

    const onSettingsPress = () => {
      isGuest
        ? Alert.alert(
            tProduct('Not available in guest mode'),
            tProduct('Please log in with your account or register'),
            [
              { text: tProduct('Login / Register'), onPress: () => navigation.navigate('Welcome') },
              { text: tProduct('Ok'), onPress: () => {} },
            ],
          )
        : navigation.navigate(SCREENS.NutritionSettings);
    };

    return productName ? (
      <ProductDetailsComponent
        hasCaloriesInfo={hasCaloriesInfo}
        favorite={favorite}
        likes={likes}
        background_url={background_url}
        customFields={customFields}
        serving_size={serving_size}
        serving_size_unit={serving_size_unit}
        calories={calories}
        isCart={isCart}
        isGuest={isGuest}
        description={description}
        rating={rating}
        phone={phone}
        productId={id}
        productName={productName}
        extraGroups={extraGroups || []}
        goBack={goBackHandler}
        onLikePress={onLikePress}
        getNutritionDayPortion={getNutritionDayPortion}
        getCaloriesDayPortion={getCaloriesDayPortion}
        onSettingsPress={onSettingsPress}
        defaultExtras={defaultExtras}
        is_available_for_customer_package={Boolean(vessel_settings?.is_available_for_customer_package)}
        is_available_for_julienne_vessels={Boolean(vessel_settings?.is_available_for_julienne_vessels)}
        isDeliveryCartCurrentShop={isDeliveryCartCurrentShop}
      />
    ) : (
      <Preloader>
        <ActivityIndicator size="large" color="#fff" />
      </Preloader>
    );
  },
);

const Preloader = styled(View)`
  margin-top: 45%;
`;
