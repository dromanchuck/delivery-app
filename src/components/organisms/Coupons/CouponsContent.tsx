import React, { memo, useCallback } from 'react';
import { View, Text } from 'react-native';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import moment from 'moment';
import { useDispatch, useSelector } from 'react-redux';
import i18next from 'i18next';

import { ICoupon } from 'core';
import { TouchableOpacity, EIconsNames, Icon } from 'atoms';
import { getCouponText } from 'helpers/coupons';
import { getFontFamily } from 'services/FontService';
import { setCoupon } from 'core/reducers/CartReducer';
import { SmallButton } from 'atoms';
import { selectProductCountAndSum, selectCoupon } from 'core/selectors';
import { CurrencyType } from 'core/types';
import { getDisplayedPrice } from 'core/helpers';
import { COLORS } from 'core/constants';
import { CARD_HEIGHT } from './Coupons';
import { ScrollView } from 'react-native-gesture-handler';

interface IProps {
  coupons: ICoupon[];
  onClose: () => void;
}

export const CouponsContent = memo(
  ({ coupons, onClose }: IProps) => {
    const { t } = useTranslation('paymentsMethods');
    const mask = 'DD.MM.YYYY';
    const dispatch = useDispatch();
    const { currency } = useSelector(selectProductCountAndSum);
    const selectedCoupon = useSelector(selectCoupon);

    const setCouponHandler = useCallback(
      (couponId: number) => () => {
        onClose();
        requestAnimationFrame(() => dispatch(setCoupon(couponId)));
      },
      [dispatch, coupons],
    );

    return (
      <ScrollWrapper style={{ height: coupons.length >= 5 ? CARD_HEIGHT * 5 : undefined }}>
        {coupons.map((coupon: ICoupon) => {
          const expires = moment(coupon.available_to).locale(i18next.language).format(mask);
          const max_coupon_amount = coupon?.max_coupon_amount;
          const min_order_amount = coupon?.min_order_amount;
          const is_first_order_only = coupon?.is_first_order_only;

          const couponValues = { max_coupon_amount, min_order_amount, is_first_order_only };

          const keys = Object.keys(couponValues)?.filter(key => couponValues[key]);

          const locationsJoined = coupon?.restrictions?.locations?.join(', ');
          const shopsJoined = coupon?.restrictions?.shops?.join(', ');

          const locationsText = locationsJoined ? ` ${t('inCoupon')} ${locationsJoined}` : '';
          const shopsText = shopsJoined ? ` ${t('inCoupon')} ${shopsJoined}` : '';

          return (
            <Wrapper activeOpacity={0.8} onPress={setCouponHandler(coupon.id)} key={coupon.id}>
              <Container>
                <TextBlock>
                  <Name>{coupon.name}</Name>
                  <Info>
                    {coupon?.discount ? (
                      <Discount>
                        <SmallButton
                          name={`${getCouponText(coupon.type, coupon.amount, coupon.currency_code, t)}`}
                          isActive={true}
                          disabled={true}
                        />
                      </Discount>
                    ) : null}

                    {shopsText || locationsText ? (
                      <CouponText>{t('Only') + shopsText + locationsText}</CouponText>
                    ) : null}
                  </Info>
                  <MinMaxView>
                    {couponValues &&
                      keys?.map((key: string, index, arr) => {
                        const isLast = index === arr.length - 1;

                        return (
                          <>
                            {couponValues[key] ? (
                              <MinMaxValue>
                                {typeof couponValues[key] === 'number'
                                  ? `${t(key)} ${getDisplayedPrice(currency, couponValues[key])} ${
                                      CurrencyType[currency]
                                    }`
                                  : t('Only valid for the first order')}
                              </MinMaxValue>
                            ) : null}
                            {!isLast && <Dot />}
                          </>
                        );
                      })}
                  </MinMaxView>
                  <Expires>
                    {t('Expires on')} {expires}
                  </Expires>
                </TextBlock>
                {coupon.id === selectedCoupon.couponId ? (
                  <IconWrapper>
                    <Icon name={EIconsNames.checked} width={12} height={9} />
                  </IconWrapper>
                ) : null}
              </Container>
            </Wrapper>
          );
        })}
      </ScrollWrapper>
    );
  },
  (_prev, next) => {
    const hasDiscount = next.coupons.every(coupon => coupon.discount);

    return !hasDiscount;
  },
);

const Wrapper = styled(TouchableOpacity)`
  padding-left: 14px;
`;

const Container = styled(View)`
  border-bottom-width: 1px;
  border-bottom-color: ${COLORS.divider};
  padding-right: 23;
  flex-direction: row;
  padding-top: 16;
  padding-bottom: 16;
  justify-content: space-between;
`;

const TextBlock = styled(View)`
  flex: 1;
`;

const Name = styled(Text)`
  color: ${COLORS.charcoal};
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 18px;
  line-height: 28px;
  margin-bottom: 4;
`;

const CouponText = styled(Text)`
  font-family: ${getFontFamily('Alegreya')};
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoal};
  padding-right: 50;
  flex-wrap: wrap;
`;

const Discount = styled(View)`
  margin-right: 16;
`;

const Expires = styled(Text)`
  font-size: 16px;
  line-height: 24px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  color: ${COLORS.charcoal};
`;

const Info = styled(View)`
  flex-direction: row;
  margin-bottom: 6;
  padding-right: 50;
  flex: 1;
  flex-wrap: wrap;
`;

const IconWrapper = styled(View)`
  align-items: center;
  justify-content: center;
`;

const ScrollWrapper = styled(ScrollView)`
  height: 100%;
`;

const Dot = styled(View)`
  width: 4px;
  height: 4px;
  background: ${COLORS.charcoalLight};
  border-radius: 50;
  margin-right: 8;
  margin-left: 8;
`;

const MinMaxView = styled(View)`
  align-items: center;
  flex-direction: row;
  margin-top: 8;
  flex-wrap: wrap;
`;

const MinMaxValue = styled(Text)`
  font-size: 14px;
  line-height: 16px;
  font-family: ${getFontFamily('AlegreyaSans', 400)};
`;
