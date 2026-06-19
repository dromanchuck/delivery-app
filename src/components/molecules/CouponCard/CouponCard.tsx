import React from 'react';
import styled from 'styled-components';

import { View, Text } from 'react-native';
import { widthPercentageToDP } from 'react-native-responsive-screen';
import { useTranslation } from 'react-i18next';
import moment from 'moment';
import i18next from 'i18next';

import { ICoupon } from 'core/reducers';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';
import { getCouponText } from 'helpers/coupons';
import { SmallButton } from 'atoms';
import { CurrencyType } from 'core/types';

interface IProps extends ICoupon {}

export const CouponCard = ({
  name,
  amount,
  currency_code = 'EUR',
  restrictions,
  available_from,
  available_to,
  type,
  min_order_amount,
  max_coupon_amount,
  is_first_order_only,
}: IProps) => {
  const { t } = useTranslation('paymentsMethods');

  const mask = 'DD.MM.YYYY';

  const locationsJoined = restrictions?.locations?.join(', ');
  const shopsJoined = restrictions?.shops?.join(', ');

  const locationsText = locationsJoined ? ` ${t('inCoupon')} ${locationsJoined}` : '';
  const shopsText = shopsJoined ? ` ${t('inCoupon')} ${shopsJoined}` : '';

  const from = moment(available_from).locale(i18next.language).format(mask);
  const to = moment(available_to).locale(i18next.language).format(mask);

  const currentValueText = getCouponText(type, amount, currency_code, t);

  return (
    <Wrapper>
      <MainWrapper>
        <InfoWrapper>
          <CouponName>{name}</CouponName>
          <Info>
            <SmallButtonCoupon>
              <SmallButton name={currentValueText} isActive={true} disabled={true} />
            </SmallButtonCoupon>
            {shopsText || locationsText ? <PlaceText>{t('Only') + shopsText + locationsText}</PlaceText> : null}
          </Info>
        </InfoWrapper>
      </MainWrapper>
      {min_order_amount || max_coupon_amount || is_first_order_only ? (
        <>
          <Divider />
          <Requerements>
            {max_coupon_amount ? (
              <RequerementRow>
                <Dot />
                <RequerementsText>
                  {t('Max discount')} {max_coupon_amount} {CurrencyType[currency_code]}
                </RequerementsText>
              </RequerementRow>
            ) : null}
            {min_order_amount ? (
              <RequerementRow>
                <Dot />
                <RequerementsText>
                  {t('Min order')} {min_order_amount} {CurrencyType[currency_code]}
                </RequerementsText>
              </RequerementRow>
            ) : null}

            {is_first_order_only ? (
              <RequerementRow>
                <Dot />
                <RequerementsText>{t('Only valid for the first order')}</RequerementsText>
              </RequerementRow>
            ) : null}
          </Requerements>
        </>
      ) : null}
      <Divider />
      <TimeWrapper>
        <ExpiresWrapper>
          <DateTitleText>{`${t('Expires')}`}</DateTitleText>
          <DateText>{to}</DateText>
        </ExpiresWrapper>
        <VerticalDivider />
        <ActivatedWrapper>
          <DateTitleText>{`${t('Activated')}`}</DateTitleText>
          <DateText>{from}</DateText>
        </ActivatedWrapper>
      </TimeWrapper>
    </Wrapper>
  );
};

const Wrapper = styled(View)`
  margin-bottom: 25;
  width: ${widthPercentageToDP(91.5)};
  background: ${COLORS.charcoal};
`;

const MainWrapper = styled(View)`
  flex-direction: row;
  padding: 16px;
`;

const TimeWrapper = styled(View)`
  flex-direction: row;
`;

const DateWrapperCommon = styled(View)`
  width: 50%;
  padding: 16px 0 16px;

  justify-content: center;
  align-items: center;
`;

const ExpiresWrapper = styled(DateWrapperCommon)``;

const ActivatedWrapper = styled(DateWrapperCommon)``;

const InfoWrapper = styled(View)`
  flex: 1;
`;

const CouponName = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  font-size: 18px;
  line-height: 28px;
  margin-bottom: 2px;
  color: ${COLORS.eggWhite};
`;

const PlaceText = styled(Text)`
  font-family: ${getFontFamily('Alegreya', 400)};
  color: ${COLORS.eggWhite};
  font-size: 16px;
  line-height: 24px;
  align-items: flex-start;
`;

const DateCommon = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 14px;
  line-height: 20px;
`;

const DateText = styled(DateCommon)`
  color: ${COLORS.eggWhite};
  font-weight: bold;
  line-height: 24px;
`;

const DateTitleText = styled(DateCommon)`
  color: ${COLORS.peach};
`;

const Divider = styled(View)`
  height: 1;
  background: ${COLORS.charcoalMedium};
  width: 91%;
  align-self: center;
`;

const VerticalDivider = styled(View)`
  width: 1;
  height: 46;
  background: ${COLORS.charcoalMedium};
  align-self: center;
`;

const Info = styled(View)`
  flex-direction: row;
  flex-wrap: wrap;
`;

const Requerements = styled(View)`
  padding: 16px;
`;

const RequerementsText = styled(Text)`
  color: ${COLORS.eggWhite};
`;

const RequerementRow = styled(View)`
  flex-direction: row;
  align-items: center;
`;

const Dot = styled(View)`
  width: 4;
  height: 4;
  border-radius: 50;
  background: ${COLORS.eggWhite};
  margin-right: 8;
`;

const SmallButtonCoupon = styled(View)`
  padding-right: 16;
`;
