import React, { useCallback, memo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';
import { useNavigation } from '@react-navigation/core';

import { PreparationStatuses } from 'core/types';
import { changeOrderSet, hideButtonsSet } from 'core/constants';
import { abandonOrder, cancelOrder } from 'core';
import { selectCurrentOrder } from 'core/selectors';

import { OrderDetails } from './OrderDetails';
import { formatProducts } from './helpers';

interface IProps {
  isClose: boolean;
}

export const OrderDetailsContainer = memo(({ isClose }: IProps) => {
  const dispatch = useDispatch();
  const currentOrder = useSelector(selectCurrentOrder);
  const navigation = useNavigation();

  const onPressAbandon = useCallback(() => {
    dispatch(abandonOrder(currentOrder?.id));
  }, [currentOrder, abandonOrder]);

  const cancelOrderHandler = useCallback(() => {
    dispatch(cancelOrder(currentOrder?.id));

    if (isClose) {
      navigation.navigate('Providers');
    } else {
      navigation.goBack();
    }
  }, [currentOrder]);

  if (currentOrder) {
    const {
      provider_name,
      status,
      currency_code,
      total_amount,
      vat_amount,
      stripe_payment,
      discount_amount,
      provider_time_zone,
      pickup_time,
      order_items,
      gross_amount,
      comment,
      is_need_cutlery,
      is_customer_own_bag,
      tips_amount,
      tips_percent,
      deliveryAddress,
    } = currentOrder;

    const products = formatProducts(order_items, currency_code);

    const now = moment.tz(provider_time_zone);
    const date = moment(pickup_time).tz(provider_time_zone);
    const diffMinutes = now.diff(date, 'minutes');

    const possibleToAbandon = status === PreparationStatuses.FINISHED && diffMinutes >= 0;
    const hideCancelButton = hideButtonsSet.has(status);

    return (
      <OrderDetails
        products={products}
        totalSum={total_amount}
        includedVat={vat_amount}
        providerName={provider_name}
        currency={currency_code}
        isCancelOrderDisabled={!changeOrderSet.has(status)}
        paymentMethod={stripe_payment?.payment_method}
        possibleToAbandon={possibleToAbandon}
        discountAmount={discount_amount}
        hideCancelButton={hideCancelButton}
        grossSum={gross_amount}
        comment={comment}
        needCutlery={is_need_cutlery}
        isClose={isClose}
        abandonOrder={onPressAbandon}
        cancelOrder={cancelOrderHandler}
        tipsAmount={tips_amount}
        tipsPercent={tips_percent}
        deliveryAddress={deliveryAddress}
        needBag={!is_customer_own_bag}
      />
    );
  }

  return null;
});
