import React, { useMemo, memo } from 'react';
import styled from 'styled-components';
import { View, Text } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

import { getFontFamily } from 'services/FontService';
import { CurrencyType } from 'core/types';
import { getDisplayedPrice } from 'core/helpers';
import { COLORS } from 'core/constants';

interface IProps {
  title: string;
  description: string;
  currency?: string;
  price?: number;
  fullWidth?: boolean;
}

export const ModificationContent = memo(({ title, description, currency, price, fullWidth = false }: IProps) => {
  const style = useMemo(() => ({ width: fullWidth ? wp(70) : wp(60) }), [fullWidth]);

  return (
    <Info>
      <Container>
        <TextWrapper style={style}>
          <Title>{title?.trim()}</Title>
          {description ? <Description>{description?.trim()}</Description> : null}
        </TextWrapper>
      </Container>
      {price > 0 ? (
        <Price>
          <PriceText>
            {price === 0 ? '' : `+${getDisplayedPrice(currency || 'EUR', price)} ${CurrencyType['EUR']}`}
          </PriceText>
        </Price>
      ) : null}
    </Info>
  );
});

const TextWrapper = styled(View)`
  align-self: flex-start;
`;

const Price = styled(View)`
  flex-direction: row;
`;

const Title = styled(Text)`
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoal};
  font-family: ${getFontFamily('WorkSans', 700)};
  margin-bottom: 4;
`;

const Description = styled(Text)`
  color: ${COLORS.charcoalLight};
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  margin-bottom: 4;
  font-size: 14px;
  line-height: 20px;
`;

const Info = styled(View)`
  position: relative;
`;

const PriceText = styled(Text)`
  font-family: ${getFontFamily('WorkSans', 700)};
  font-size: 14px;
  line-height: 20px;
  color: ${COLORS.charcoal};
  margin-right: 20;
`;

const Container = styled(View)`
  align-items: flex-start;
`;
