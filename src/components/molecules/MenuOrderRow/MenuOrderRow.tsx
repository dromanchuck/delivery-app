import React, { useCallback } from 'react';
import styled from 'styled-components';
import moment from 'moment';
import 'moment-timezone';

import { View, Text, Image } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';

import { WINDOW_WIDTH } from 'services/PlatformService';
import { Icon, RectButton } from 'atoms';
import { getFontFamily } from 'services/FontService';
import { monthsWords } from 'helpers';
import { IOrder } from 'core';
import { CurrencyType, PreparationStatuses } from 'core/types';
import { SwipeToDelete } from 'molecules';

import { getDisplayedPrice } from 'core/helpers';
import { COLORS, typesOfOrderReceipt } from 'core/constants';
import { logo } from 'assets/img';

interface IProps extends IOrder {
  seeDetails: () => void;
  deleteOrder: () => void;
}

export const MenuOrderRow = ({
  pickup_number,
  rated,
  status,
  total_amount,
  id,
  can_be_rated,
  order_items,
  provider_id,
  provider_icon_url,
  provider_logo_url,
  provider_name,
  currency_code,
  pickup_time,
  provider_time_zone,
  type,
  seeDetails,
  deleteOrder,
}: IProps) => {
  const navigation = useNavigation();
  const { t } = useTranslation('ordersHistory');
  const { t: tStatus } = useTranslation('orderStatus');
  const isDelivery = type === 'DELIVERY';
  const isDineIn = type === 'DINE_IN';

  const orderReceipt = typesOfOrderReceipt[type];

  const date = moment(pickup_time).tz(provider_time_zone);
  const day = date.date();
  const month = t(monthsWords[date.month()]).substr(0, 3);

  const onPressRateOrder = useCallback(
    () =>
      navigation.navigate('RateOrder', {
        orderID: id,
        orderProducts: order_items,
        providerID: provider_id,
        providerLogo: provider_icon_url,
        providerName: provider_name,
        backgroundImage: provider_logo_url,
      }),
    [id, order_items, provider_id, provider_icon_url, provider_name, status, navigation, provider_logo_url],
  );

  const currentStatus = isDelivery
    ? status === PreparationStatuses.FINISHED
      ? PreparationStatuses.IN_DELIVERY
      : status === PreparationStatuses.PICKED_UP
      ? PreparationStatuses.DELIVERY_FINISHED
      : status
    : isDineIn
    ? status === PreparationStatuses.FINISHED
      ? PreparationStatuses.DINE_IN
      : status === PreparationStatuses.PICKED_UP
      ? PreparationStatuses.DINE_IN_FINISHED
      : status
    : status;

  const renderRow = useCallback(
    () => (
      <MainWrapper activeOpacity={1} onPress={seeDetails}>
        <MenuOrderRowContainer>
          <LeftBlock>
            <Logo>
              <Image
                source={Boolean(provider_icon_url) ? { uri: provider_icon_url } : logo}
                style={{ width: 56, height: 56 }}
              />
            </Logo>
            <Order>
              <OrderID>{`${t('Order')} #${pickup_number}`}</OrderID>
              <OrderStatusContainer>
                <OrderStatus status={status}>
                  <OrderStatusText status={status}>{tStatus(currentStatus)}</OrderStatusText>
                </OrderStatus>
                {orderReceipt && <Icon name={orderReceipt} />}
              </OrderStatusContainer>
              <ProviderName>{provider_name}</ProviderName>
            </Order>
          </LeftBlock>

          <OrderDetails>
            <OrderPriceWrapper>
              <OrderDate>{`${month} ${day}, ${date.format('HH:mm')}`}</OrderDate>
              <OrderPrice>{`${getDisplayedPrice(currency_code, total_amount)}${
                CurrencyType[currency_code]
              }`}</OrderPrice>
            </OrderPriceWrapper>
          </OrderDetails>
        </MenuOrderRowContainer>
        {!rated && can_be_rated && PreparationStatuses.PICKED_UP === status && (
          <RateProduct onPress={onPressRateOrder}>
            <RateText>{t('Rate Now')}</RateText>
          </RateProduct>
        )}
      </MainWrapper>
    ),
    [
      seeDetails,
      provider_name,
      pickup_number,
      status,
      currency_code,
      total_amount,
      month,
      day,
      date,
      rated,
      can_be_rated,
      isDelivery,
      onPressRateOrder,
    ],
  );

  const isPossibleDelete = [
    PreparationStatuses.PICKED_UP,
    PreparationStatuses.ABANDONED,
    PreparationStatuses.DECLINED,
    PreparationStatuses.CANCELED_BY_CUSTOMER,
  ].find((preparationStatus: PreparationStatuses) => status === preparationStatus);

  return (
    <Row>
      {Boolean(isPossibleDelete) ? (
        <SwipeToDelete onPress={deleteOrder}>{renderRow()}</SwipeToDelete>
      ) : (
        <>{renderRow()}</>
      )}
    </Row>
  );
};

const MenuOrderRowContainer = styled(View)`
  flex-direction: row;
  padding: 0 16px 0 0;
  margin-bottom: 16px;
  justify-content: space-between;
  padding-top: 10;
  padding-bottom: 10;
  padding-left: 16px;
`;

const MainWrapper = styled(RectButton)`
  padding: 16px 0 0 0;
  border-bottom-width: 1;
  border-bottom-color: ${COLORS.divider};
  background: ${COLORS.eggWhite};
`;

const Order = styled(View)`
  flex-direction: column;
  align-items: flex-start;
`;

const OrderPriceWrapper = styled(View)`
  position: absolute;
  right: 0;
  align-items: flex-end;
`;

const OrderID = styled(Text)`
  font-family: ${getFontFamily('WorkSans', 700)};
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoal};
  margin-bottom: 8px;
`;

function getStatusBackground(status: PreparationStatuses) {
  switch (status) {
    case PreparationStatuses.DECLINED:
    case PreparationStatuses.CANCELED_BY_CUSTOMER:
    case PreparationStatuses.ABANDONED:
    case PreparationStatuses.EXPIRED: {
      return COLORS.tabasco;
    }
    case PreparationStatuses.ACCEPTED:
    case PreparationStatuses.DRAFT:
    case PreparationStatuses.PREPARING:
    case PreparationStatuses.NEW: {
      return COLORS.saffron;
    }
    case PreparationStatuses.PICKED_UP:
    case PreparationStatuses.DELIVERED:
    case PreparationStatuses.FINISHED: {
      return COLORS.green;
    }
  }
}

const OrderStatus = styled(View)<{ status: PreparationStatuses }>`
  background: ${({ status }) => getStatusBackground(status)};
  padding: 4px 12px;
  align-items: center;
  width: auto;
  margin-right: 17;
`;

const OrderStatusText = styled(Text)<{ status: PreparationStatuses }>`
  font-family: ${getFontFamily('WorkSans', 700)};
  font-size: 12px;
  line-height: 16px;
  text-transform: uppercase;
  color: ${({ status }) =>
    status === PreparationStatuses.PREPARING ||
    status === PreparationStatuses.DRAFT ||
    status === PreparationStatuses.NEW ||
    status === PreparationStatuses.ACCEPTED
      ? COLORS.charcoal
      : COLORS.eggWhite};
`;

const OrderDetails = styled(View)`
  flex-direction: row;
`;

const OrderPrice = styled(Text)`
  font-family: ${getFontFamily('WorkSans', 700)};
  font-size: 14px;
  line-height: 20px;
  color: ${COLORS.charcoal};
`;

const OrderDate = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  font-size: 14px;
  line-height: 20px;
  color: ${COLORS.charcoalLight};
  margin-bottom: 14;
`;

const RateProduct = styled(RectButton)`
  align-items: center;
  padding: 10px 0;
  border-width: 1px;
  border-color: ${COLORS.charcoal};
  width: ${WINDOW_WIDTH - 18};
  align-self: center;
  margin-bottom: 20;
`;

const RateText = styled(Text)`
  font-family: ${getFontFamily('WorkSans', 700)};
  text-transform: uppercase;
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoal};
`;

const Logo = styled(View)`
  border-radius: 50;
  margin-right: 16;
`;

const Row = styled(View)``;

const LeftBlock = styled(View)`
  flex-direction: row;
`;

const ProviderName = styled(Text)`
  font-size: 14px;
  line-height: 20px;
  color: ${COLORS.charcoalLight};
  margin-top: 8;
`;

const OrderStatusContainer = styled(View)`
  flex-direction: row;
`;
