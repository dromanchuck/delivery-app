import React, { useEffect, useCallback, useMemo, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useIsFocused } from '@react-navigation/core';
import { InteractionManager } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';

import {
  selectProductCountAndSum,
  selectCurrentPaymentMethod,
  selectCreateOrderStatus,
  selectDefaultAddress,
  getProfile,
} from 'selectors';

import { createOrder, applyForAllProductPackaging, calcaluteCurrentCart } from 'core';

import { OrderCreatedModal } from 'organisms';

import {
  selectTipsAmount,
  selectAddress,
  selectCartProviders,
  selectProductsWithPackaging,
  selectShowVesselHint,
  selectCartReceiveType,
} from 'core/selectors/CartSelectors';

import { setCoupon } from 'core/reducers/CartReducer';
import { useCartError } from 'hooks';
import { CheckoutComponent } from './CheckoutComponent';
import { ReceiveType } from 'core/types';

interface IProps {
  navigation: StackNavigationProp<{}>;
}

export const Checkout = ({ navigation }: IProps) => {
  const { currency, totalSum, includedVat, discountAmount, grossSum } = useSelector(selectProductCountAndSum);
  const currentPaymentMethod = useSelector(selectCurrentPaymentMethod);
  const { loading, success } = useSelector(selectCreateOrderStatus);
  const dispatch = useDispatch();
  const vesselMenuRef = useRef(null);
  const isFocused = useIsFocused();

  const provider = useSelector(selectCartProviders);
  const tipsAmount = useSelector(selectTipsAmount);

  const receiveType = useSelector(selectCartReceiveType);
  const isDelivery = receiveType === ReceiveType.delivery;
  const isDineIn = receiveType === ReceiveType.dineIn;
  const cartAddress = useSelector(selectAddress);
  const defaultAddress = useSelector(selectDefaultAddress);
  const address = cartAddress.address1 ? cartAddress : defaultAddress || cartAddress;

  const { julienneVesselsProducts, amountOfTrueJulienneVessels } = useSelector(selectProductsWithPackaging);
  const showVesselHint = useSelector(selectShowVesselHint);

  const isSelected = amountOfTrueJulienneVessels === julienneVesselsProducts.length;
  const { phone_number } = useSelector(getProfile);

  useCartError();

  useEffect(() => {
    InteractionManager.runAfterInteractions(() => {
      requestAnimationFrame(() => dispatch(calcaluteCurrentCart()));
    });
  }, [dispatch]);

  const goBackHandler = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const orderNow = useCallback(() => {
    if (!loading && !success) {
      dispatch(createOrder(provider));
    }
  }, [loading, createOrder, dispatch, provider]);

  useEffect(() => {
    if (showVesselHint && amountOfTrueJulienneVessels > 0 && isFocused) {
      requestAnimationFrame(() => vesselMenuRef?.current?.show());
    }
  }, [showVesselHint, vesselMenuRef, amountOfTrueJulienneVessels, isFocused]);

  const closeCoupon = useCallback(() => dispatch(setCoupon(null)), [dispatch, setCoupon]);

  const setUsingReusableDishesHandler = useCallback(() => {
    dispatch(applyForAllProductPackaging({ type: 'JULIENNE_VESSEL', isSelected: !isSelected }));
  }, [dispatch, isSelected]);

  const productCount = useMemo(() => provider?.products?.reduce((acc, curr) => acc + (curr.count || 1), 0), [provider]);

  const juliennePackgeProductsCount = useMemo(
    () => julienneVesselsProducts.reduce((acc, curr) => acc + (curr.count || 1), 0),
    [provider],
  );

  const zipCodes = provider?.delivery_settings?.zip_codes;
  const isOutsideDeliveryHint = address?.zipCode ? !zipCodes?.find(item => item === address?.zipCode) : false;

  return (
    <>
      <CheckoutComponent
        includedVat={includedVat}
        discountAmount={discountAmount}
        grossSum={grossSum}
        closeCoupon={closeCoupon}
        currency={currency}
        orderNow={orderNow}
        goBackHandler={goBackHandler}
        providerId={provider.providerId}
        currentPaymentMethod={currentPaymentMethod}
        totalSum={totalSum}
        isLoading={loading}
        phone_number={phone_number}
        tipsAmount={tipsAmount}
        isDelivery={isDelivery}
        isDineIn={isDineIn}
        address={address}
        productsCount={productCount}
        juliennePackgeProductsCount={juliennePackgeProductsCount}
        useReusableDishes={amountOfTrueJulienneVessels === julienneVesselsProducts.length}
        setUsingReusableDishes={setUsingReusableDishesHandler}
        minOrderValue={provider?.delivery_settings?.minimum_order_amount || 0}
        showOutsideDeliveryHint={isDelivery && Boolean(zipCodes?.length) && isOutsideDeliveryHint}
        vesselMenuRef={vesselMenuRef}
      />

      {isFocused ? <OrderCreatedModal /> : null}
    </>
  );
};
