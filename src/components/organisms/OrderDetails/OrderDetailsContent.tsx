import React from 'react';
import styled from 'styled-components';

import { View, Text, Alert } from 'react-native';
import Animated from 'react-native-reanimated';
import { TFunction } from 'i18next';
import { ScrollView } from 'react-native-gesture-handler';

import { CartField, CartTotalSum } from 'molecules';
import { getFontFamily } from 'services/FontService';
import { IPaymentMethod } from 'core/types';
import { Button, Payment, EButtonTheme, EIconsNames } from 'atoms';

import { IOrderProduct } from './OrderDetails';
import { toNativeMethods } from 'core/helpers';
import { IAddress, ICoupon, PaymentMethodType } from 'core';
import { COLORS } from 'core/constants';
import { CutleryField } from './CutleryField';
import { OrderProductCard } from './OrderProductCard';
import { TipsField } from '../TipsField';
import { percentTextMap } from '../Tips';
import { formatAddress } from 'helpers/cart';
import { DisposableBagsField } from './OwnBagField';

interface IProps {
  opacity: Animated.Node<number>;
  products: IOrderProduct[];
  tCommon: TFunction;
  providerName: string;
  t: TFunction;
  currency: string;
  totalSum: number;
  includedVat: number;
  isCancelOrderDisabled: boolean;
  paymentMethod: IPaymentMethod;
  possibleToAbandon: boolean;
  animatedValue: Animated.Node<number>;
  onClose: () => void;
  cancelOrder: () => void;
  abandonOrder: () => void;
  onLayout: (event: any) => void;
  discountAmount: number;
  hideCancelButton: boolean;
  grossSum: number;
  coupon?: ICoupon;
  comment: string;
  needCutlery: boolean;
  tipsAmount: number;
  tipsPercent: number;
  snapPoint: number;
  deliveryAddress: IAddress;
  needBag: boolean;
}

const getPaymentsProps = (payment: IPaymentMethod) => {
  if (
    payment.payment_method_type === PaymentMethodType.APPLE_PAY ||
    payment.payment_method_type === PaymentMethodType.GOOGLE_PAY
  ) {
    return {
      brand: toNativeMethods[payment.payment_method_type],
      hideBrandName: false,
    };
  }

  return {
    brand: payment.brand,
    lastFour: payment.last_four,
    hideBrandName: true,
  };
};

const packagingTypesText = {
  CUSTOMER_OWN: 'In your own dish',
  JULIENNE_VESSEL: 'In reusable dish',
};

export const renderContent = ({
  opacity,
  products,
  t,
  currency,
  totalSum,
  includedVat,
  isCancelOrderDisabled,
  paymentMethod,
  possibleToAbandon,
  discountAmount,
  hideCancelButton,
  grossSum,
  comment,
  needCutlery,
  tipsAmount,
  tipsPercent,
  snapPoint,
  deliveryAddress,
  needBag,
  onLayout,
  abandonOrder,
  cancelOrder,
}: IProps) => () => {
  const cancelOrderHandler = () => {
    Alert.alert(
      t('Cancel order'),
      t('Are you sure?'),
      [
        {
          text: t('Yes'),
          onPress: cancelOrder,
        },
        { text: t('No'), style: 'cancel' },
      ],
      { cancelable: false },
    );
  };

  const abandonOrderHandler = () => {
    Alert.alert(
      t('Your order will be disposed of and you won’t get your money back'),
      t('Are you sure?'),
      [
        {
          text: t('Yes'),
          onPress: abandonOrder,
        },
        { text: t('No'), style: 'cancel' },
      ],
      { cancelable: false },
    );
  };

  const { title, subtitle } = deliveryAddress ? formatAddress(deliveryAddress) : { title: '', subtitle: '' };

  return (
    <WhiteWrapper>
      <Content style={{ opacity, height: snapPoint - 69 }}>
        <ScrollWrapper showsVerticalScrollIndicator={false} scrollEventThrottle={16}>
          <View onLayout={onLayout}>
            <ProductsWrapper>
              <ListWrapper>
                {products.map(
                  ({ productId, productName, currency, price, count, imageUrl, extraProducts, packaging_type }) => {
                    const extraTitles = extraProducts.map(extra => extra.name);
                    const extraKeys = extraTitles.join('');

                    const fullPrice =
                      price +
                      extraProducts.reduce((acc, curr) => {
                        const currentExtraPrice = curr?.count ? curr.price * (curr.count / count) : curr.price;

                        return acc + currentExtraPrice;
                      }, 0);

                    return (
                      <View key={productId + extraKeys}>
                        <OrderProductCard
                          fullPrice={fullPrice}
                          extraProducts={extraProducts}
                          productName={productName}
                          currency={currency}
                          imageUrl={imageUrl}
                          count={count}
                          extraTitles={extraTitles}
                          price={price}
                          packaging_type={packaging_type ? t(packagingTypesText[packaging_type]) : null}
                        />
                      </View>
                    );
                  },
                )}
                {comment ? (
                  <CommentContainer>
                    <Title>{t('Order comment')}</Title>
                    <CommentText>{comment}</CommentText>
                  </CommentContainer>
                ) : null}
              </ListWrapper>
            </ProductsWrapper>
            {tipsPercent ? (
              <TipsContainer>
                <TipsField
                  tipsAmount={tipsAmount}
                  tipsPercent={tipsPercent * 100}
                  grossSum={grossSum}
                  currency={currency}
                  hideArrow
                  hideDivider
                />
              </TipsContainer>
            ) : null}
            {!needCutlery && <CutleryField needCutlery={needCutlery} />}
            {!needBag && <DisposableBagsField />}
            {title ? (
              <TipsContainer>
                <CartField
                  title={title}
                  subtitle={subtitle}
                  iconName={EIconsNames.borderMarker}
                  iconSize={{ width: 24, height: 24 }}
                  rightChild={<View />}
                />
              </TipsContainer>
            ) : null}
            {paymentMethod && totalSum !== 0 ? (
              <PaymentMethodWrapper>
                <Payment
                  {...getPaymentsProps(paymentMethod)}
                  lastFourStyle={{ fontFamily: getFontFamily('WorkSans', 700) }}
                  hasIcon={true}>
                  <PaymentMethod>{t('Payment method')}</PaymentMethod>
                </Payment>
              </PaymentMethodWrapper>
            ) : null}

            <CartTotalSum
              currency={currency}
              totalSum={totalSum}
              includedVat={includedVat}
              discountAmount={discountAmount}
              grossSum={grossSum}
              tips={tipsAmount}>
              {possibleToAbandon ? (
                <Button text={t('Won’t pick up')} theme={EButtonTheme.red} onPress={abandonOrderHandler} />
              ) : (
                !hideCancelButton && (
                  <Button
                    text={t('Cancel order')}
                    theme={EButtonTheme.red}
                    onPress={cancelOrderHandler}
                    disabled={isCancelOrderDisabled}
                    width={92}
                  />
                )
              )}
            </CartTotalSum>
          </View>
        </ScrollWrapper>
      </Content>
    </WhiteWrapper>
  );
};

const WhiteWrapper = styled(View)`
  height: 100%;
  background-color: ${COLORS.charcoal};
`;

const ProductsWrapper = styled(View)`
  width: 100%;
  align-self: center;
  position: relative;
  background-color: ${COLORS.eggWhite};
`;

const Content = styled(Animated.View)`
  background-color: ${COLORS.charcoal};
  height: 100%;
  z-index: 1;
`;

const ScrollWrapper = styled(ScrollView)`
  position: relative;
  background-color: ${COLORS.charcoal};
`;

const PaymentMethodWrapper = styled(View)`
  padding: 20px;
  width: 100%;
  align-self: center;
  background: ${COLORS.lightGray};
`;

const ListWrapper = styled(View)``;

const PaymentMethod = styled(Text)`
  color: ${COLORS.charcoalLight};
  font-size: 14px;
  line-height: 20px;
  font-family: ${getFontFamily('AlegreyaSans', 400)};
`;

const CommentContainer = styled(View)`
  padding: 16px 17px;
  border-bottom-color: ${COLORS.divider};
  border-bottom-width: 1;
`;

const Title = styled(Text)`
  font-size: 18px;
  line-height: 28px;
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  color: ${COLORS.charcoal};
`;

const CommentText = styled(Text)`
  font-size: 14px;
  line-height: 20px;
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  color: ${COLORS.charcoal};
  padding-right: 30px;
`;

const TipsContainer = styled(View)`
  background: ${COLORS.lightGray};
  margin-bottom: -1;
  padding-bottom: 3;
`;
