import React, { useState, useEffect, useCallback, useRef } from 'react';
import styled from 'styled-components';
import { View, Alert, StatusBar } from 'react-native';

import { ScrollView, Switch } from 'react-native-gesture-handler';
import { useTranslation } from 'react-i18next';
import Animated from 'react-native-reanimated';
import { Portal } from 'react-native-paper';

import { ScreenHeader, CartTotalSum, OrderValues, CartField } from 'molecules';
import { Icon, EIconsNames, Button as ButtonComponent, EButtonTheme, Hint } from 'atoms';
import { AddressMenu, CartPickUpFieldContainer as CartPickUpField, PhoneMenu, VesselMenu } from 'organisms';

import { IAddress, ICard } from 'core';
import { COLORS } from 'core/constants';
import { CurrencyType } from 'core/types';
import { getDisplayedPrice } from 'core/helpers';
import { isIOS } from 'services/PlatformService';
import { useMountState } from 'hooks';

import { DeliveryCartField } from './DeliveryCartField';
import { EcoGameBanner } from './EcoGameBanner';
import { AmountOfGuestsField } from './AmountOfGuestsField';
import { SectionTitle } from './SectionTitle';
import { PaymentMethodsField } from './PaymentMethodsField';
import { CouponsField } from './CouponsField';
import { AddressField } from './AddressField';
import { PhoneField } from './PhoneField';
import { CartTipsField } from './CartTipsField';

interface IProps {
  totalSum: number;
  includedVat: number;
  currency: string;
  providerId: number;
  grossSum: number;
  isLoading: boolean;
  discountAmount: number;
  currentPaymentMethod?: ICard;
  phone_number: string;
  tipsAmount: number;
  isDelivery: boolean;
  address: IAddress;
  productsCount: number;
  juliennePackgeProductsCount: number;
  useReusableDishes: boolean;
  minOrderValue: number;
  showOutsideDeliveryHint: boolean;
  isDineIn: boolean;
  vesselMenuRef: any;
  setUsingReusableDishes: () => void;
  goBackHandler: () => void;
  orderNow: () => void;
  closeCoupon: () => void;
}

const defaultPadding = isIOS ? 180 : 125;

function getPaddingBottom(showMinOrderHint: boolean, showOutsideDeliveryHint: boolean, isDelivery: boolean) {
  if (isDelivery) {
    return [showMinOrderHint, showOutsideDeliveryHint].reduce((acc, value) => (value ? acc + 50 : acc), defaultPadding);
  }

  return defaultPadding;
}

const switchConfig = {
  trackColor: { false: COLORS.charcoal, true: COLORS.green },
  thumbColor: COLORS.eggWhite,
  ios_backgroundColor: COLORS.charcoal,
};

const cartFieldStyle = { backgroundColor: isIOS ? COLORS.eggWhite : undefined };

export const CheckoutComponent = ({
  totalSum,
  grossSum,
  includedVat,
  currency,
  isLoading,
  discountAmount,
  providerId,
  currentPaymentMethod: paymentMethod,
  phone_number,
  tipsAmount,
  isDelivery,
  address,
  productsCount,
  juliennePackgeProductsCount,
  useReusableDishes,
  minOrderValue,
  showOutsideDeliveryHint,
  isDineIn,
  vesselMenuRef,
  setUsingReusableDishes,
  goBackHandler,
  orderNow,
  closeCoupon,
}: IProps) => {
  const { t } = useTranslation('cart');

  const isMounted = useMountState();
  const [highlightRequired, setHighlightRequired] = useState(false);

  const hasPaymentMethod = Boolean(paymentMethod?.brand);
  const orderImpossible = totalSum > 0 && totalSum <= 0.5 && currency === 'EUR';
  const phoneMenuRef = useRef(null);
  const addressMenuRef = useRef(null);

  const { firstName } = address;

  useEffect(() => {
    if (orderImpossible) {
      Alert.alert(t('Warning'), t('Payment less than is not possible'));
    }
  }, [orderImpossible]);

  const orderNowHandler = useCallback(() => {
    if (isDelivery && (!firstName || !phone_number)) {
      if (firstName && !phone_number) {
        Alert.alert(t('Warning'), t('Please enter a phone number'));
        setHighlightRequired(true);

        return;
      }

      Alert.alert(t('Warning'), t('Please enter an address for the delivery'));
      setHighlightRequired(true);

      return;
    }

    if (isDineIn && !phone_number) {
      Alert.alert(t('Warning'), t('Please enter a phone number'));
      setHighlightRequired(true);

      return;
    }

    if (discountAmount === grossSum && !hasPaymentMethod && discountAmount !== 0 && totalSum === 0) {
      orderNow();

      return;
    }

    if (!hasPaymentMethod) {
      Alert.alert(t('Warning'), t('Please add a payment method first'));
      setHighlightRequired(true);

      return;
    }

    orderNow();
  }, [
    orderNow,
    isDelivery,
    firstName,
    phone_number,
    setHighlightRequired,
    isDineIn,
    discountAmount,
    grossSum,
    hasPaymentMethod,
    totalSum,
  ]);

  const products = productsCount;
  const availableProducts = juliennePackgeProductsCount;

  const vesselsDescription =
    availableProducts === products
      ? t('For all products available')
      : t('For products available', { x: availableProducts, y: products });

  const leftToDelivery = minOrderValue - grossSum;
  const highlightPhone = highlightRequired && !phone_number && isDineIn;
  const highlightAddress = highlightRequired && isDelivery && !firstName;
  const highlightAddressPhone = highlightRequired && isDelivery && !phone_number;
  const highlightPaymentMethod = highlightRequired && !hasPaymentMethod;

  return (
    <>
      <StatusBar barStyle={'light-content'} />
      <Wrapper>
        <ScreenHeader text={t('Checkout')} onPress={goBackHandler} transparent>
          <Icon name={EIconsNames.arrow} width={24} height={24} />
        </ScreenHeader>

        <Content
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: getPaddingBottom(leftToDelivery > 0, showOutsideDeliveryHint, isDelivery),
          }}>
          <DeliveryCartField />
          <CartPickUpField providerId={providerId} isDelivery={isDelivery} isDineIn={isDineIn} />
          {isDineIn ? (
            <AmountOfGuestsField />
          ) : (
            <>
              <Divider />
              <EcoGameBanner />
            </>
          )}

          {juliennePackgeProductsCount > 0 && !isDineIn ? (
            <CartField
              title={t('Reusable dishes')}
              subtitle={vesselsDescription}
              style={cartFieldStyle}
              rightChild={<Switch {...switchConfig} value={useReusableDishes} onValueChange={setUsingReusableDishes} />}
              hideDivider={true}>
              <Icon name={EIconsNames.blackVessels} width={24} height={24} />
            </CartField>
          ) : null}

          <SectionTitle>{t('Tips')}</SectionTitle>
          <CartTipsField isDelivery={isDelivery} />

          {isDelivery ? (
            <AddressField
              highlightAddress={highlightAddress}
              highlightAddressPhone={highlightAddressPhone}
              onPress={addressMenuRef?.current?.show}
            />
          ) : null}

          <SectionTitle>{t('Payments and coupons')}</SectionTitle>

          <PaymentMethodsField highlightPaymentMethod={highlightPaymentMethod} />
          <CouponsField />

          {!isDelivery && (
            <>
              <SectionTitle>{t('Contact')}</SectionTitle>
              <PhoneField highlightPhone={highlightPhone} onPress={phoneMenuRef?.current?.show} />
            </>
          )}

          <Divider topBorder />
          <OrderValuesWrapper>
            <OrderValues
              currency={currency}
              includedVat={includedVat}
              discountAmount={discountAmount}
              grossSum={grossSum}
              onCloseCoupon={closeCoupon}
              tips={tipsAmount}
            />
          </OrderValuesWrapper>
        </Content>

        <ButtonContainer>
          {leftToDelivery > 0 && isDelivery ? (
            <Hint topBorder>
              {t('left for the minimum order value', {
                min: `${getDisplayedPrice(currency, leftToDelivery)} ${CurrencyType[currency]}`,
              })}
            </Hint>
          ) : null}
          {showOutsideDeliveryHint ? <Hint>{t('Unfortunately you are outside the delivery area')}</Hint> : null}
          <CartTotalSum
            currency={currency}
            totalSum={totalSum}
            includedVat={includedVat}
            discountAmount={discountAmount}
            grossSum={grossSum}
            hideValues={true}
            onCloseCoupon={closeCoupon}>
            {currency ? (
              <ButtonComponent
                isLoading={isLoading}
                text={t('Order now')}
                theme={EButtonTheme.red}
                width={91.5}
                onPress={orderNowHandler}
                disabled={orderImpossible || (isDelivery && (leftToDelivery > 0 || showOutsideDeliveryHint))}
              />
            ) : null}
          </CartTotalSum>
        </ButtonContainer>
      </Wrapper>
      {isMounted ? (
        <>
          <Portal>
            <VesselMenu ref={vesselMenuRef} />
          </Portal>
          <Portal>
            <PhoneMenu ref={phoneMenuRef} />
          </Portal>
          <Portal>
            <AddressMenu ref={addressMenuRef} />
          </Portal>
        </>
      ) : null}
    </>
  );
};

const Wrapper = styled(View)`
  height: 100%;
  ${isIOS ? `background: ${COLORS.charcoal}` : ''}
`;

const Content = styled(ScrollView)`
  position: relative;
  flex: 1;
  height: 100%;
  z-index: 10;
`;

const ButtonContainer = styled(Animated.View)`
  position: absolute;
  bottom: 0;
  width: 100%;
  background: ${COLORS.charcoal};
  z-index: 20;
`;

const OrderValuesWrapper = styled(View)`
  background: ${COLORS.charcoal};
`;

const Divider = styled(View)<{ topBorder?: boolean }>`
  width: 100%;
  height: 8px;
  background: ${COLORS.lightGray};
  border-color: ${COLORS.divider};

  ${({ topBorder }) => (topBorder ? `border-top: 1;` : null)}
`;
