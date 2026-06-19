import styled from 'styled-components';
import React, { memo } from 'react';
import { Image, Text, View } from 'react-native';

import { IExtra } from 'core';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';
import { getDisplayedPrice } from 'core/helpers';
import { CurrencyType } from 'core/types';
import { Icon, EIconsNames } from 'atoms';
import { PackagingType } from 'core/reducers/CartReducer';
import { T } from 'ramda';

interface IProps {
  imageUrl: string;
  productName: string;
  extraTitles: string[];
  extraProducts: IExtra[];
  count: number;
  currency: string;
  fullPrice: number;
  price: number;
  packaging_type?: PackagingType;
}

export const OrderProductCard = memo(
  ({
    imageUrl,
    productName,
    extraTitles,
    extraProducts,
    count,
    currency,
    fullPrice,
    price,
    packaging_type,
  }: IProps) => {
    return (
      <ProductCard>
        <ProductWrapper>
          <Info>
            <ProductName>{productName}</ProductName>
            {packaging_type ? <ReusableDishes>{packaging_type}</ReusableDishes> : null}
            <View>
              {extraTitles.map((title, index) => (
                <ExtraTitle key={index}>
                  {title} {extraProducts[index].count / count > 1 && `x${extraProducts[index].count / count}`}
                </ExtraTitle>
              ))}
            </View>

            <PriceWrapper>
              <>
                <CountView>
                  {count > 1 && (
                    <BoxCount>
                      <Icon name={EIconsNames.productCountCross} width={5.5} height={5.5} />
                      <Count>{count}</Count>
                    </BoxCount>
                  )}

                  <Prices>
                    {currency ? (
                      <Price>
                        {getDisplayedPrice(currency, extraTitles.length ? fullPrice * count : price * count)}{' '}
                        {CurrencyType[currency]}
                      </Price>
                    ) : null}
                  </Prices>
                </CountView>
              </>
            </PriceWrapper>
          </Info>
          {Boolean(imageUrl) && (
            <ImageWrapper>
              <ProductImage source={{ uri: imageUrl }} />
            </ImageWrapper>
          )}
        </ProductWrapper>
      </ProductCard>
    );
  },
);

const ExtraTitle = styled(Text)`
  color: ${COLORS.charcoalLight};
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  font-size: 14px;
  line-height: 20px;
  margin-bottom: 5;
`;

const Price = styled(Text)`
  font-family: ${getFontFamily('WorkSans', 700)};
  color: ${COLORS.charcoal};
  font-size: 14px;
  line-height: 20px;
`;

const ProductWrapper = styled(View)`
  flex-direction: row;
`;

const ImageWrapper = styled(View)`
  flex-direction: row;
`;

const ProductImage = styled(Image)`
  width: 64;
  height: 64;
  background: ${COLORS.tabasco};
`;

const Info = styled(View)`
  margin-left: 10;
  justify-content: center;
  flex: 1;
`;

const ProductName = styled(Text)`
  color: ${COLORS.charcoal};
  font-family: ${getFontFamily('WorkSans', 700)};
  font-size: 16px;
  line-height: 24px;
  margin-bottom: 4px;
`;

const ProductCard = styled(View)`
  padding: 16px 15px 14px;
  border-bottom-color: ${COLORS.divider};
  border-bottom-width: 1;
  justify-content: space-between;
`;

const PriceWrapper = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding-right: 10;
`;

const Count = styled(Price)`
  color: ${COLORS.eggWhite};
  font-size: 14px;
  line-height: 20px;
  font-family: ${getFontFamily('WorkSans', 700)};
  justify-content: center;
  align-items: center;
  margin-left: 4px;
`;

const CountView = styled(View)`
  flex-direction: row;
  align-items: center;
`;

const BoxCount = styled(View)`
  background: ${COLORS.green};
  padding: 2px 8px;
  flex-direction: row;
  align-items: center;
  margin-right: 12px;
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

const ReusableDishes = styled(Text)`
  font-size: 16px;
  line-height: 20px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  color: ${COLORS.green};
  margin-bottom: 8px;
`;
