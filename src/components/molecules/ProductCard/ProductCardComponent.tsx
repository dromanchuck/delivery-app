import React, { memo, useMemo } from 'react';
import styled from 'styled-components';
import { View, Text } from 'react-native';
import Highlighter from 'react-native-highlight-words';
import Image from 'react-native-fast-image';

import { getFontFamily } from 'services/FontService';
import { Tags, ColorModes } from 'molecules/Tags';
import { getDisplayedPrice } from 'core/helpers';
import { COLORS } from 'core/constants';
import { Icon, EIconsNames, KeywordLabel, RectButton } from 'atoms';
import { isIOS, SCREEN_WIDTH } from 'services/PlatformService';
import { calculateProductCardHeight } from 'helpers/products';
import { IKeyword } from 'core/types';

interface IProductStyled {
  available: boolean;
}

export enum ProductCardTheme {
  basic = 'basic',
  ratings = 'ratings',
}

interface IMode {
  mode: ProductCardTheme;
}

const heightLightStyle = {
  fontSize: 16,
  fontFamily: getFontFamily('WorkSans'),
  lineHeight: 20,
  paddingTop: 2,
  paddingBottom: 8,
};

export const ProductCardComponent = memo(
  ({
    searchText,
    onPressHandler,
    logo_url,
    productName,
    description,
    tagsProps,
    currency,
    price,
    currencyIcon,
    availableToOrder,
    t,
    mode = ProductCardTheme.basic,
    user_rating,
    product_price,
    available,
    is_available_for_customer_package,
    is_available_for_julienne_vessels,
    keywords = [],
    favorite,
  }: any) => {
    const label = useMemo(() => keywords?.find((item: IKeyword) => item?.type === 'LABEL'), [keywords]);
    const hasLabel = is_available_for_customer_package || is_available_for_julienne_vessels || label;

    const height = useMemo(() => calculateProductCardHeight(description, logo_url, hasLabel), [
      description,
      logo_url,
      mode === ProductCardTheme.ratings ? true : hasLabel,
    ]);

    const iconName = is_available_for_julienne_vessels
      ? EIconsNames.juliennePackaging
      : is_available_for_customer_package
      ? EIconsNames.ownPackaging
      : undefined;

    return (
      <Wrapper>
        <ProductContainerList
          mode={mode}
          onPress={onPressHandler}
          activeOpacity={0.8}
          style={{ height: mode === ProductCardTheme.ratings ? 197 : height }}>
          <Row>
            <Info isFull={!Boolean(logo_url)}>
              {searchText ? (
                <Highlighter
                  style={{
                    ...heightLightStyle,
                    color: COLORS.charcoalLight,
                  }}
                  highlightStyle={{
                    ...heightLightStyle,
                    color: COLORS.charcoal,
                  }}
                  searchWords={[searchText]}
                  textToHighlight={productName}
                />
              ) : (
                <ProductTitle numberOfLines={2} available={availableToOrder}>
                  {productName}
                </ProductTitle>
              )}
              {ProductCardTheme.ratings === mode && (
                <Ratings>
                  <Icon name={EIconsNames.starWhite} width={12} height={11} />
                  <RatingsCount>{user_rating}</RatingsCount>
                </Ratings>
              )}
              {iconName || label ? (
                <LabelWrapper>
                  {label ? <KeywordLabel label={label} isProduct={true} /> : null}
                  {iconName ? <Icon name={iconName} /> : null}
                </LabelWrapper>
              ) : null}
              {Boolean(description?.length) && <ProductText numberOfLines={2}>{description?.trimEnd()}</ProductText>}
            </Info>
            {Boolean(logo_url) && (
              <ProductImage source={{ uri: logo_url }}>
                <BoxBG available={availableToOrder} />
              </ProductImage>
            )}
          </Row>
          <ProductFooter mode={mode}>
            <Tags {...tagsProps} colorMode={ColorModes.middle} isFavorite={favorite} />
            <Prices>
              {product_price !== price && (
                <OldPrice>{`${getDisplayedPrice(currency, product_price)} ${currencyIcon}`}</OldPrice>
              )}
              <Price available={availableToOrder}>
                {available ? `${getDisplayedPrice(currency, price)} ${currencyIcon}` : t('Not available')}
              </Price>
            </Prices>
          </ProductFooter>
        </ProductContainerList>
      </Wrapper>
    );
  },
);

const ProductImage = styled(Image)`
  width: 64;
  height: 64;
  margin-bottom: 10px;
`;

const ProductTitle = styled(Text)`
  font-family: ${getFontFamily('WorkSans')};
  padding: 0 0 0 0;
  color: ${({ available }: IProductStyled) => (available ? COLORS.charcoal : COLORS.charcoalLight)};
  font-size: 16px;
  line-height: 24px;
  padding-bottom: 6;
`;

const ProductText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  color: ${COLORS.charcoalLight};
  font-size: 14px;
  line-height: 20px;
  padding-bottom: 8;
`;

const Price = styled(Text)`
  font-size: 12px;
  line-height: 23px;
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('WorkSans')};
  text-transform: uppercase;
  text-align: center;
  padding: 0 9px;
  background: ${({ available }: IProductStyled) => (available ? COLORS.charcoal : COLORS.charcoalLight)};
  height: 24px;
  margin-top: 3px;
`;

const BoxBG = styled(View)<{ available: string }>`
  position: absolute;
  top: 0;
  left: 0;
  width: 64;
  height: 64;

  ${({ available }) =>
    !available &&
    `
      background: ${COLORS.charcoalLight};
      opacity: 0.4
  `};
`;

const Row = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  width: 100%;
  padding-right: 16;
`;

const ProductContainerList = styled(RectButton)<IMode>`
  border-bottom-width: 1;
  border-bottom-color: #d5cebd;
  flex-direction: row;
  justify-content: flex-start;
  padding-bottom: 16;
  padding-top: 16;
  width: 100%;
  margin-bottom: 20;

  ${({ mode }) =>
    mode === ProductCardTheme.ratings &&
    `
    padding-bottom: 40;
  `};
`;

const Info = styled(View)<{ isFull: boolean }>`
  padding-left: 16px;
  width: ${({ isFull }) => (isFull ? SCREEN_WIDTH - 16 : SCREEN_WIDTH - 95)};
  height: 100%;
`;

const ProductFooter = styled(View)<IMode>`
  width: 100%;
  padding: 0 16px;
  flex-direction: row;
  justify-content: space-between;

  ${({ mode }) =>
    mode === ProductCardTheme.basic &&
    `
    position: absolute;
    bottom: 12;
  `};
  ${({ mode }) =>
    mode === ProductCardTheme.ratings &&
    `
    position: absolute;
    bottom: 12;
  `};
`;

const Prices = styled(View)`
  flex-direction: row;
`;

const OldPrice = styled(Text)`
  font-size: 16px;
  line-height: 20px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  color: ${COLORS.charcoalLight};
  text-decoration: line-through;
  text-decoration-style: solid;
  text-decoration-color: ${COLORS.charcoalLight};
  padding: 0 14px 5px;
  height: 24px;
  margin-top: 4px;
`;

const Ratings = styled(View)`
  padding: 4px 10px;
  background: ${COLORS.tabasco};
  flex-direction: row;
  align-items: center;
  margin-bottom: 8px;
  align-self: flex-start;
  width: 45px;
  margin-bottom: 6;
`;

const RatingsCount = styled(Text)`
  font-size: 16px;
  line-height: 17px;
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  margin-left: 4px;
`;

const LabelWrapper = styled(View)`
  flex-direction: row;
  margin-bottom: 6;
  flex-wrap: wrap;
`;

const Wrapper = styled(View)`
  border-bottom-width: 1;
  border-bottom-color: #d5cebd;
  ${isIOS ? `background: ${COLORS.eggWhite}` : ''}
`;
