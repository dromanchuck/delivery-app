import React from 'react';
import styled from 'styled-components';

import { View, Text, TouchableOpacity } from 'react-native';

import FastImage from 'react-native-fast-image';

import { getFontFamily } from 'services/FontService';
import { WINDOW_WIDTH } from 'services/PlatformService';
import { Icon, EIconsNames, SoldOutOverlay } from 'atoms';
import { CurrencyType, IRating } from 'core/types';
import { getDisplayedPrice } from 'core/helpers';
import { Tags } from '../Tags';
import { greyDefaultProduct } from 'assets/img';

interface IMenuProductCard {
  lastRow: boolean;
  singleRow: boolean;
  firstRow: boolean;
}

interface IProps extends IMenuProductCard {
  name: string;
  rating: IRating;
  likes: number;
  price: number;
  currency: string;
  logoURL: string;
  showUserRating?: boolean;
  userRating?: number;
  available: boolean;
  description: string;
  ordersStopped: boolean;
  onPress: () => void;
  onPricePress: () => void;
}

export const MenuProductCard = (props: IProps) => {
  const {
    name,
    rating,
    logoURL,
    price,
    likes,
    lastRow,
    singleRow,
    firstRow,
    showUserRating = false,
    userRating,
    available,
    currency = 'EUR',
    onPress,
    onPricePress,
    description,
    ordersStopped,
  } = props;

  const availablePrice = ordersStopped ? false : available;

  return (
    <MenuProductCardContainer
      lastRow={lastRow}
      singleRow={singleRow}
      firstRow={firstRow}
      activeOpacity={0.8}
      onPress={onPress}>
      <Wrapper lastRow={lastRow}>
        <LogoBox>
          <MenuProductCardImage source={logoURL ? { uri: logoURL } : greyDefaultProduct} />
          {!available && <SoldOutOverlay />}
          {showUserRating && (
            <UserRatingContainer>
              <Star name={EIconsNames.starWhite} width={12} height={11} />
              <UserRating>{userRating}</UserRating>
            </UserRatingContainer>
          )}
        </LogoBox>
        <MenuProductCardInfo>
          <HeaderRow>
            <ProductName>{name}</ProductName>
          </HeaderRow>
          <BodyRow>
            <ProductText numberOfLines={3}>{description}</ProductText>
          </BodyRow>
          <FooterRow>
            <Tags score={+rating?.score.toFixed(1)} likes={likes} />
            <PriceTouchable onPress={onPricePress}>
              <Price available={availablePrice}>
                <PriceText available={availablePrice}>
                  {getDisplayedPrice(currency, price)} {CurrencyType[currency]}
                </PriceText>
              </Price>
            </PriceTouchable>
          </FooterRow>
        </MenuProductCardInfo>
      </Wrapper>
    </MenuProductCardContainer>
  );
};

const Wrapper = styled(View)<{ lastRow: boolean }>`
  flex-direction: row;
  width: 100%;
  padding-bottom: 16px;
  padding-right: 16px;
  border-bottom-width: ${({ lastRow }) => (lastRow ? 0 : 1)};
  border-bottom-color: #eee;
`;

const MenuProductCardContainer = styled(TouchableOpacity)<IMenuProductCard>`
  flex-direction: row;
  padding: 16px 0 0 16px;
  width: ${WINDOW_WIDTH - 32};
  border-radius: ${({ singleRow }) => (singleRow ? '12px' : '0')};
  border-bottom-right-radius: ${({ lastRow }) => (lastRow ? '12px' : '0')};
  border-bottom-left-radius: ${({ lastRow }) => (lastRow ? '12px' : '0')};
  border-top-right-radius: ${({ firstRow }) => (firstRow ? '12px' : '0')};
  border-top-left-radius: ${({ firstRow }) => (firstRow ? '12px' : '0')};
  background-color: #fff;
`;

const MenuProductCardImage = styled(FastImage)`
  width: 88px;
  height: 74px;
  border-radius: 6px;
`;

const MenuProductCardInfo = styled(View)`
  margin-left: 16px;
  flex: 1;
`;

const ProductName = styled(Text)`
  font-family: ${getFontFamily('text', 'regular')};
  font-size: 14px;
  line-height: 14px;
  letter-spacing: -0.28px;
  color: #07010f;
  width: 85%;
`;

const UserRating = styled(Text)`
  font-family: ${getFontFamily('text', 'regular')};
  font-weight: 600;
  font-size: 12px;
  margin-left: 4px;
  color: #ffffff;
`;

const ProductText = styled(Text)`
  font-family: ${getFontFamily('text', 'regular')};
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.24px;
  color: rgba(134, 134, 134, 0.64);
`;

const PriceTouchable = styled(TouchableOpacity)`
  padding: 10px;
  z-index: 10;
`;

const Price = styled(View)`
  border-radius: 12px;
  padding: 0 8px;
  background: ${({ available }: IProductStyled) => (available ? '#fdb12e' : '#f1f1f1')};
  z-index: 10;
`;

const PriceText = styled(Text)`
  font-family: ${getFontFamily('text', 'semibold')};
  font-size: 12px;
  line-height: 20px;
  letter-spacing: -0.24px;
  color: ${({ available }: IProductStyled) => (available ? '#ffffff' : '#B2B2B2')};
`;

const HeaderRow = styled(View)`
  flex-direction: row;
  align-items: center;
  width: 100%;
`;

const BodyRow = styled(View)`
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  margin-top: 6;
`;

const FooterRow = styled(View)`
  flex-direction: row;
  align-items: center;
  width: 100%;
  padding-top: 7;
  position: relative;
  justify-content: space-between;
`;

const UserRatingContainer = styled(View)`
  flex-direction: row;
  position: absolute;
  right: 21;
  top: 60;
  align-items: center;
  background: #fdb12e;
  border: 2px solid #ffffff;
  border-radius: 32px;
  padding: 4px 8px;
  height: 24px;
`;

const Star = styled(Icon)``;

const LogoBox = styled(View)`
  position: relative;
  height: 74px;
`;
