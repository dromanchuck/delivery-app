import React from 'react';
import styled from 'styled-components';
import { View, Text, StatusBar, ScrollView, StyleSheet, TextStyle } from 'react-native';

import { useTranslation } from 'react-i18next';
import Animated from 'react-native-reanimated';
import { BorderlessButton } from 'react-native-gesture-handler';

import { CartTotalSum, CartField, ScreenHeader } from 'molecules';
import { Icon, EIconsNames, Button as ButtonComponent, EButtonTheme } from 'atoms';
import { ICartProviderList } from 'core';
import { CartComment } from 'organisms';

import { ProductsList } from './ProductsList';

import { COLORS } from 'core/constants';

const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);

interface IProps {
  paymentProvider: string;
  totalSum: number;
  currency: string;
  provider: ICartProviderList;
  grossSum: number;
  isPossibleVessels: boolean;
  deleteCart: () => void;
  goBackHandler: () => void;
  goToCheckOut: () => void;
}

const LIST_PADDING_BOTTOM = 200;

export const Cart = ({
  totalSum,
  grossSum,
  currency,
  isPossibleVessels,
  deleteCart,
  goToCheckOut,
  goBackHandler,
}: IProps) => {
  const { t } = useTranslation('cart');
  const hasProducts = Boolean(grossSum);

  return (
    <>
      <StatusBar barStyle={'light-content'} />
      <Wrapper>
        <ScreenHeader
          text={t('Item Carts')}
          onPress={goBackHandler}
          transparent
          rightButton={
            <Trash onPress={deleteCart}>
              <Icon name={EIconsNames.trash} />
            </Trash>
          }>
          <Icon name={EIconsNames.arrow} width={24} height={24} />
        </ScreenHeader>
        <Content
          showsVerticalScrollIndicator={false}
          scrollEventThrottle={40}
          contentContainerStyle={{
            paddingBottom: LIST_PADDING_BOTTOM,
          }}>
          <ProductsWrapper>
            <ProductsList />
          </ProductsWrapper>
          <CartComment />
          <Cutlery>
            <CartField
              titleStyle={styles.cartFieldStyle}
              title={t('Select in the next step, when you would like to receive your order')}
              rightChild={<View />}
              hideDivider={!isPossibleVessels}>
              <Icon name={EIconsNames.greyClock} width={24} height={24} />
            </CartField>
          </Cutlery>
          {isPossibleVessels && (
            <Cutlery>
              <CartField
                titleStyle={styles.cartFieldStyle}
                title={t('Select in the next step, if you would like to receive your order in reusable dishes')}
                rightChild={<View />}
                hideDivider={true}>
                <Icon name={EIconsNames.juliennePackaging} width={24} height={24} />
              </CartField>
            </Cutlery>
          )}
        </Content>

        <CartTotalSum currency={currency} totalSum={totalSum} hideValues={true}>
          {currency ? (
            <ButtonComponent
              text={<Text>{t('Check out')}</Text>}
              theme={EButtonTheme.red}
              width={91.5}
              onPress={goToCheckOut}
              disabled={!hasProducts}
            />
          ) : null}
        </CartTotalSum>
      </Wrapper>
    </>
  );
};

const Wrapper = styled(View)`
  height: 100%;
`;

const Trash = styled(BorderlessButton)``;

const Content = styled(AnimatedScrollView)`
  position: relative;
`;

const ProductsWrapper = styled(View)``;

const Cutlery = styled(View)`
  background: ${COLORS.lightGray};
  padding-top: 2;
  padding-bottom: 3;
  margin-bottom: -1;
`;

const styles = StyleSheet.create({
  cartFieldStyle: { fontSize: 16, fontWeight: '500', lineHeight: 24 } as TextStyle,
});
