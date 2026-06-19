import React from 'react';
import styled from 'styled-components';

import { View, Text, Image } from 'react-native';

import { getFontFamily } from 'services/FontService';
import { Rating } from 'atoms';
import { IOrderItem } from 'core';
import { greyDefaultProduct } from 'assets/img';
import { COLORS } from 'core/constants';
import { SCREEN_WIDTH } from 'services/PlatformService';

interface IProps extends IOrderItem {
  rating: number;
  onPressRatingProduct: (index: number) => void;
}

export const RatingProductCard = ({ product_logo_url, product_name, rating, onPressRatingProduct }: IProps) => {
  return (
    <RatingProductCardContainer>
      <RatingProductCardInfo isFull={!Boolean(product_logo_url)}>
        <RatingProductCardName>{product_name}</RatingProductCardName>
        <Rating starWidth={30} starHeight={18} rating={rating} onPress={onPressRatingProduct} />
      </RatingProductCardInfo>
      {Boolean(product_logo_url) && <RatingProductCardImage source={{ uri: product_logo_url }} />}
    </RatingProductCardContainer>
  );
};

const RatingProductCardContainer = styled(View)`
  flex-direction: row;
  padding: 16px;
  border-bottom-width: 1;
  border-bottom-color: ${COLORS.divider};
  justify-content: space-between;
`;

const RatingProductCardImage = styled(Image)`
  width: 64px;
  height: 64px;
  background: ${COLORS.tabasco};
`;

const RatingProductCardInfo = styled(View)<{ isFull: boolean }>`
  margin-right: 16px;
  justify-content: space-between;
  width: ${({ isFull }) => (isFull ? '100%' : SCREEN_WIDTH - 110)};
`;

const RatingProductCardName = styled(Text)`
  font-family: ${getFontFamily('text', 'regular')};
  font-size: 14px;
  line-height: 16px;
  letter-spacing: -0.28px;
  color: #07010f;
`;
