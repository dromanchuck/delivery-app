import React, { memo, ReactNode } from 'react';
import styled from 'styled-components';
import { View, Text, Alert } from 'react-native';
import { widthPercentageToDP } from 'react-native-responsive-screen';
import { useTranslation } from 'react-i18next';

import { Counter, TouchableOpacity } from 'atoms';
import { getFontFamily } from 'services/FontService';
import { isIOS } from 'services/PlatformService';
import { CurrencyType } from 'core/types';

import { getDisplayedPrice } from 'core/helpers';
import { COLORS } from 'core/constants';

interface IProps {
  price: number;
  count: number;
  currency: string;
  isIncrementDisabled: boolean;
  available: boolean;
  nonAvailableReason?: string;
  productName?: string;
  incrementScore: () => void;
  decrementScore: () => void;
  addToCartHandler: () => void;
  onPressProductName?: () => void;
  ordersStopped?: boolean;
  children?: ReactNode;
}

export const ProductOptions = memo(
  ({
    price,
    count,
    incrementScore,
    decrementScore,
    currency,
    addToCartHandler,
    available = true,
    isIncrementDisabled,
    nonAvailableReason,
    productName,
    onPressProductName,
    ordersStopped = false,
    children,
  }: IProps) => {
    const { t } = useTranslation('productOptions');

    const addToCard = () => {
      if (!available) {
        Alert.alert(nonAvailableReason || t('This product currently is not available'));
        return;
      }

      addToCartHandler();
    };

    const currencyIcon = CurrencyType[currency];

    const displayedPrice = `${getDisplayedPrice(currency, price)} ${currencyIcon}`;

    return (
      <BottomWrapper>
        {children}
        <OptionsContainer>
          <Content>
            <PriceWrapper>
              <Price>{displayedPrice}</Price>
            </PriceWrapper>
            <View>
              {productName && (
                <ProductNameWrapper>
                  <TouchableOpacity onPress={onPressProductName} activeOpacity={0.8}>
                    <ProductName numberOfLines={1} onPress={onPressProductName}>
                      {productName}
                    </ProductName>
                  </TouchableOpacity>
                </ProductNameWrapper>
              )}
              <Counter
                decrementScore={decrementScore}
                incrementScore={incrementScore}
                quantity={count}
                isIncrementDisabled={isIncrementDisabled}
                rightIconWhite={true}
                leftIconWhite={true}
                leftButtonStyle={{ padding: 16 }}
                rightButtonStyle={{ padding: 16 }}
                containerStyle={{ width: 154 }}
              />
            </View>
            {Boolean(available && !ordersStopped) ? (
              <AddToCartButton activeOpacity={0.8} onPress={addToCard} available={available}>
                <ButtonText available={available}>{t('Add to cart')}</ButtonText>
              </AddToCartButton>
            ) : ordersStopped ? (
              <AddToCartButton
                activeOpacity={isIncrementDisabled ? 1 : 0.8}
                style={{ opacity: isIncrementDisabled ? 0.5 : 1 }}
                available={false}>
                <ButtonText available={false}>{t('Add to cart')}</ButtonText>
              </AddToCartButton>
            ) : (
              <AddToCartButton
                activeOpacity={isIncrementDisabled ? 1 : 0.8}
                style={{ opacity: isIncrementDisabled ? 0.5 : 1 }}
                available={available}>
                <ButtonText available={available}>{t('Not available')}</ButtonText>
              </AddToCartButton>
            )}
          </Content>
        </OptionsContainer>
      </BottomWrapper>
    );
  },
);

const OptionsContainer = styled(View)`
  width: 100%;
  height: ${isIOS ? 130 : 100};
  background: ${COLORS.charcoal};
`;

const Content = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px;
  padding-top: 40;
`;

interface IProductOptions {
  available: boolean;
}

const AddToCartButton = styled(TouchableOpacity)`
  background-color: ${({ available }: IProductOptions) => (available ? COLORS.tabasco : COLORS.charcoalMedium)};
  border-color: transparent;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding: 15.5px 18px;
  width: ${widthPercentageToDP(45)};
`;

const ButtonText = styled(Text)`
  text-align: center;
  text-transform: uppercase;
  color: ${({ available }: IProductOptions) => (available ? COLORS.eggWhite : COLORS.charcoalLight)};
  font-family: ${getFontFamily('WorkSans', 700)};
`;

const ProductName = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  width: 200;
  height: 20;
  font-size: 18px;
  line-height: 20px;
  color: ${COLORS.eggWhite};
`;

const ProductNameWrapper = styled(View)`
  position: absolute;
  top: -30;
`;

const PriceWrapper = styled(View)`
  position: absolute;
  top: 10;
  right: 18;
`;

const Price = styled(Text)`
  color: ${COLORS.eggWhite};
  font-size: 18px;
  line-height: 20px;
  font-family: ${getFontFamily('AlegreyaSans', 700)};
`;

const BottomWrapper = styled(View)`
  position: absolute;
  bottom: 0;
  width: 100%;
`;
