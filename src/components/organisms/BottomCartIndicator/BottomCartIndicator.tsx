import React, { useCallback, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { BottomIndicator } from 'molecules';
import { selectProductCountAndSum, selectIsCartIndicatorVisible } from 'selectors';
import { CurrencyType } from 'core/types';
import { getDisplayedPrice } from 'core/helpers';

interface IProps {
  height?: number;
  pickBottom?: boolean;
}

export const BottomCartIndicator = ({ height, pickBottom }: IProps) => {
  const { t } = useTranslation('bottomCartIndicator');
  const navigation = useNavigation();

  const { count, totalSum, currency } = useSelector(selectProductCountAndSum);
  const isVisible = useSelector(selectIsCartIndicatorVisible);

  const isMountedRef = useRef(false);

  useEffect(() => {
    isMountedRef.current = true;
  }, [isMountedRef]);

  const onPressHandler = useCallback(() => {
    navigation.navigate('Cart');
  }, [navigation]);

  const leftText = count === 1 ? `${count} ${t('item')}` : `${count} ${t('items')}`;

  return isMountedRef.current ? (
    <BottomIndicator
      leftText={leftText}
      rightText={<Price price={totalSum} currency={currency} />}
      title={t('My cart')}
      isVisible={isVisible}
      onPress={onPressHandler}
      height={height}
      pickBottom={pickBottom}
    />
  ) : null;
};

interface IPrice {
  price: number;
  currency: string;
}

const Price = ({ price, currency }: IPrice) => {
  const currencyIcon = CurrencyType[currency];

  return currencyIcon ? (
    <PriceText>
      {price < 0
        ? `${getDisplayedPrice(currency, 0)} ${currencyIcon}`
        : `${getDisplayedPrice(currency, price)} ${currencyIcon}`}
    </PriceText>
  ) : null;
};

const PriceText = styled(Text)``;
