import React, { memo } from 'react';

import { Text, TouchableOpacity, View } from 'react-native';
import styled from 'styled-components';

import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Highlighter from 'react-native-highlight-words';

import { CurrencyType } from 'core/types';

import { getDisplayedPrice } from 'core/helpers';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';

interface IFoundProduct {
  currency: string;
  price: number;
  searchText: string;
  name: string;
  providerId: number;
  onPressProduct: () => void;
}

export const FoundProduct = memo(({ searchText, name, currency, price, onPressProduct }: IFoundProduct) => {
  return (
    <ProductBtn onPress={onPressProduct} activeOpacity={0.8}>
      <ProductTitleBox>
        <Highlighter
          style={{
            color: COLORS.charcoalLight,
            fontSize: 18,
            lineHeight: 26,
            fontFamily: getFontFamily('AlegreyaSans', 500),
          }}
          highlightStyle={{
            color: COLORS.charcoal,
            fontSize: 18,
            lineHeight: 26,
            fontFamily: getFontFamily('AlegreyaSans', 500),
          }}
          searchWords={[searchText]}
          textToHighlight={name.trim()}
        />
      </ProductTitleBox>
      <ProductPrice>
        {getDisplayedPrice(currency, price)} {CurrencyType[currency]}
      </ProductPrice>
    </ProductBtn>
  );
});

const ProductBtn = styled(TouchableOpacity)`
  flex-direction: row;
  justify-content: space-between;
  padding: 0px 0 18px 90px;
  width: 100%;
`;

const ProductTitleBox = styled(View)`
  flex-direction: row;
  justify-content: flex-start;
  width: ${wp('100%') - 184};
`;

const ProductPrice = styled(Text)`
  font-size: 18;
  line-height: 20;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  width: 60px;
  text-align: right;
  color: ${COLORS.charcoal};
`;
