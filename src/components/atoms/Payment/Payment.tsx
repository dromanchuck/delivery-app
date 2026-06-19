import React, { ReactNode, memo } from 'react';
import styled from 'styled-components';
import { View, Text, StyleProp, TextProps } from 'react-native';

import { Icon, EIconsNames } from 'atoms/Icon';
import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';
import { PaymentIcon } from './PaymentIcon';

interface IProps {
  brand: string;
  lastFour?: string;
  children?: ReactNode;
  noPaymentComponent?: ReactNode;
  hideBrandName?: boolean;
  isActive?: boolean;
  lastFourStyle?: StyleProp<TextProps>;
  hasIcon?: boolean;
}

export const Payment = memo(
  ({
    brand,
    children,
    lastFour,
    noPaymentComponent,
    hideBrandName = false,
    isActive = false,
    lastFourStyle,
    hasIcon = false,
  }: IProps) => {
    return (
      <PaymentRow>
        {noPaymentComponent || (
          <PaymentInfo>
            <PaymentInfoBrand>
              {brand && !hasIcon && <PaymentIcon brand={brand} />}
              {hasIcon && <IconBorder name={EIconsNames.borderCard} width={24} height={24} />}
              {brand && !hideBrandName && !lastFour ? (
                <Container>
                  <PaymentProviderName>{brand}</PaymentProviderName>
                  {children}
                </Container>
              ) : null}
              {lastFour ? (
                <Container>
                  <CardNumberWrapper>
                    <Icon name={EIconsNames.pmDots} />
                    <CardNumber style={lastFourStyle}>{lastFour}</CardNumber>
                  </CardNumberWrapper>
                  {children}
                </Container>
              ) : null}
            </PaymentInfoBrand>
            {isActive ? <Icon name={EIconsNames.checked} width={13} height={13} /> : null}
            {brand && hasIcon && <PaymentIcon brand={brand} />}
          </PaymentInfo>
        )}
      </PaymentRow>
    );
  },
);

const PaymentRow = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

const PaymentProviderName = styled(Text)`
  color: ${COLORS.charcoal};
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 18px;
  line-height: 28px;
`;

const CardNumberWrapper = styled(View)`
  flex-direction: row;
  align-items: center;
  margin-left: 0;
`;

const CardNumber = styled(Text)`
  text-transform: capitalize;
  color: ${COLORS.charcoal};
  margin-left: 5;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 18px;
  line-height: 28px;
`;

const PaymentInfo = styled(View)`
  color: #07010f;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`;

const Container = styled(View)`
  margin-left: 26;
`;

const PaymentInfoBrand = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

const IconBorder = styled(Icon)`
  margin-left: 5px;
`;
