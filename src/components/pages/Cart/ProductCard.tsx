import React, { memo, useCallback, useContext } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { Image, Text, View } from 'react-native';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/core';

import { Counter, Icon, EIconsNames, RectButton } from 'atoms';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';
import { getDisplayedPrice } from 'core/helpers';
import { CurrencyType } from 'core/types';
import { WINDOW_WIDTH } from 'services/PlatformService';
import { selectCartProductById, selectCartProviders, selectProductCountAndSum } from 'selectors';
import { getGroupExtrasData, prepareIncompatibleIngredients } from './helpers';
import { IExtraGroup } from 'core';
import { getProductTotalSum } from 'helpers/cart';
import { SwipeToDelete } from 'molecules';

import { Context } from './context';

interface IProps {
  productId: number;
  extras: IExtraGroup[];
}

export const ProductCard = memo(({ productId, extras: defaultExtras }: IProps) => {
  const { t } = useTranslation('cart');
  const { t: tCommon } = useTranslation('common');

  const product = useSelector(selectCartProductById(productId, defaultExtras));
  const provider = useSelector(selectCartProviders);
  const { currency: currencyCode } = useSelector(selectProductCountAndSum);
  const { updateCart, deleteProduct } = useContext(Context);

  const isIncrementDisabled = provider?.isIncrementDisabled,
    totalSum = provider?.providerTotalAmount,
    maxOrderAmount = provider?.max_order_amount,
    providerId = provider?.providerId;

  const navigation = useNavigation();

  const imageUrl = product?.imageUrl,
    productName = product?.productName,
    count = product?.count || 0,
    extras = product?.extras || [],
    product_price = product?.product_price || 0,
    currency = product?.currency,
    price = product?.price || 0;

  const extra = getGroupExtrasData(extras as IExtraGroup[]);
  const ingredients = product?.custom_fields?.ingredients || [];
  const incompatibleIngredients = prepareIncompatibleIngredients(ingredients, tCommon);

  const totalPrice = extras ? getProductTotalSum(price, count, extras) : price * count;
  const totalProductPrice = extras ? getProductTotalSum(product_price, count, extras) : product_price * count;

  const correctedCurrency = currency ? currency : (currencyCode as string);

  const nextTotalPrice = extras ? getProductTotalSum(price, count + 1, extras) : price * (count + 1);
  const isDisabled = totalSum + nextTotalPrice > maxOrderAmount;

  const incrementProductCount = useCallback(() => {
    requestAnimationFrame(() => updateCart({ providerId, productId, count: count + 1, extras }));
  }, [providerId, productId, count, extras, updateCart]);

  const decrementProductCount = useCallback(() => {
    if (count - 1 === 0) {
      requestAnimationFrame(() => deleteProduct(providerId, productId, extras));
    }

    if (count > 1) {
      requestAnimationFrame(() => updateCart({ providerId, productId, count: count - 1, extras }));
    }
  }, [providerId, productId, count, extras, updateCart, deleteProduct]);

  const onPressDelete = useCallback(() => {
    requestAnimationFrame(() => deleteProduct(providerId, productId, extras));
  }, [providerId, productId, count, extras, deleteProduct]);

  const onPressProduct = useCallback(() => {
    requestAnimationFrame(() => navigation.navigate('CartProduct', product));
  }, [product]);

  return (
    <SwipeToDelete onPress={onPressDelete}>
      <Outer>
        <ProductContainer activeOpacity={0.8} onPress={onPressProduct}>
          <Wrapper>
            <Info>
              <InfoContent isFull={!Boolean(imageUrl)}>
                <ProductName>{productName}</ProductName>
                {Boolean(incompatibleIngredients) && (
                  <IncompatibleIngredients>
                    <Line />
                    <IncompatibleIngredientsText>
                      {t('Contains ')}
                      {incompatibleIngredients}
                    </IncompatibleIngredientsText>
                  </IncompatibleIngredients>
                )}

                <Extras>
                  {extra?.titles?.map((titles: string, index) => (
                    <ExtraTitle key={index}>
                      {titles}
                      {extra?.counts[index] && extra?.counts[index] > 1 ? ` x${extra.counts[index]}` : null}
                    </ExtraTitle>
                  ))}
                </Extras>
              </InfoContent>

              {Boolean(imageUrl) && <ProductImage source={imageUrl ? { uri: imageUrl } : { uri: undefined }} />}
            </Info>
            <ActionWrapper>
              <CounterWrapper>
                <Counter
                  quantity={count}
                  incrementScore={incrementProductCount}
                  decrementScore={decrementProductCount}
                  isIncrementDisabled={isDisabled && isIncrementDisabled}
                  hideLeftBtn={false}
                  isCart={true}
                  leftButtonStyle={{ padding: 8 }}
                  rightButtonStyle={{ padding: 8 }}
                  containerStyle={{ width: 100 }}
                  countStyle={{ color: COLORS.charcoal, fontSize: 14, lineHeight: 20 }}
                />
                <Edit>
                  <Icon name={EIconsNames.edit} width={14} height={14} />
                </Edit>
              </CounterWrapper>
              <Prices>
                {totalPrice !== totalProductPrice && (
                  <OldPriceBox>
                    <OldPrice>{`${getDisplayedPrice(correctedCurrency, totalProductPrice)} ${
                      CurrencyType[correctedCurrency]
                    }`}</OldPrice>
                  </OldPriceBox>
                )}
                {correctedCurrency ? (
                  <Price>
                    {getDisplayedPrice(correctedCurrency, totalPrice)} {CurrencyType[correctedCurrency]}
                  </Price>
                ) : null}
              </Prices>
            </ActionWrapper>
          </Wrapper>
        </ProductContainer>
      </Outer>
    </SwipeToDelete>
  );
});

const ActionWrapper = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-top: 10;
`;

const IncompatibleIngredients = styled(View)`
  border-radius: 6px;
  display: flex;
  flex-direction: row;
  align-items: center;
  margin: 8px 0;
`;

const IncompatibleIngredientsText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  color: ${COLORS.charcoal};
  padding-left: 10px;
  font-size: 14px;
  line-height: 24px;
`;

const Line = styled(View)`
  width: 2px;
  height: 100%;
  background-color: ${COLORS.tabasco};
`;

const Edit = styled(View)`
  position: absolute;
  right: -32;
  top: 8;
  height: 20;
  width: 20;
  align-items: center;
  justify-content: center;
`;

const Outer = styled(View)`
  padding-left: 16;
  padding-right: 16;
  background: ${COLORS.eggWhite};
  border-bottom-color: ${COLORS.divider};
  border-bottom-width: 1;
`;

const Info = styled(View)`
  justify-content: space-between;
  flex-direction: row;
`;

const ProductName = styled(Text)`
  color: ${COLORS.charcoal};
  font-family: ${getFontFamily('WorkSans', 700)};
  font-size: 16px;
  line-height: 24px;
  margin-bottom: 5;
  padding-right: 20;
`;

const Price = styled(Text)`
  font-family: ${getFontFamily('WorkSans', 700)};
  color: ${COLORS.charcoal};
  font-size: 14px;
  line-height: 20px;
`;

const Wrapper = styled(View)`
  flex: 1;
`;

const Extras = styled(View)``;

const ExtraTitle = styled(Text)`
  color: ${COLORS.charcoalLight};
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  margin-bottom: 5;
  font-size: 14px;
  line-height: 20px;
`;

const CounterWrapper = styled(View)``;

const ProductContainer = styled(RectButton)`
  padding: 16px 0;
  width: 100%;
  z-index: 100;
  flex-direction: row;
  position: relative;
`;

const OldPrice = styled(Text)`
  font-size: 16px;
  line-height: 20px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  color: ${COLORS.charcoalLight};
  text-decoration: line-through;
  text-decoration-style: solid;
  text-decoration-color: ${COLORS.charcoalLight};
`;

const OldPriceBox = styled(View)`
  padding: 0 14px 5px;
  height: 24px;
  margin-top: 3px;
`;

const Prices = styled(View)`
  flex-direction: row;
  align-items: center;
`;

const ProductImage = styled(Image)`
  width: 64;
  height: 64;
`;

const InfoContent = styled(View)<{ isFull: boolean }>`
  width: ${({ isFull }) => (isFull ? '100%' : WINDOW_WIDTH - 98)};
`;
