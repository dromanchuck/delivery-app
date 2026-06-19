import React, { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { CartPickUpField } from './CartPickUpField';
import { selectCartProviders, selectPickUpTime, selectCreateOrderStatus } from 'selectors';
import { updatePickUp, ICartProvider } from 'core';

interface IProps {
  providerId: number;
  isDelivery: boolean;
  isDineIn: boolean;
}

export const CartPickUpFieldContainer = ({ providerId, isDelivery, isDineIn }: IProps) => {
  const cartProviders = useSelector(selectCartProviders);
  const dispatch = useDispatch();
  const providersPickUp = useSelector(selectPickUpTime);
  const { loading } = useSelector(selectCreateOrderStatus);
  const deliveryTime = cartProviders?.delivery_settings?.time || '00:00';

  const updatePickUpHandler = useCallback(
    (pickUpTime: string, date: string, startTime?: string) => {
      if (!loading) {
        dispatch(updatePickUp({ pickUpTime, providerId, pickUpDate: date, startTime }));
      }
    },
    [loading],
  );

  if (cartProviders.providerId === providerId && providersPickUp[providerId]) {
    const { time_zone, working_hours, preparation_time, providerName } = cartProviders as ICartProvider;
    const { pickUpTime, pickUpDate } = providersPickUp[providerId];
    const [_p, pickUpMinutes] = preparation_time.split(':');
    const [deliveryHours, deliveryMinutes] = deliveryTime.split(':');

    const allMinutes = Number(pickUpMinutes) + Number(deliveryMinutes) + Number(deliveryHours) * 60;

    const preparationTime = isDelivery
      ? `00:${allMinutes >= 10 ? `${allMinutes}` : `0${allMinutes}`}`
      : preparation_time;

    return pickUpTime && pickUpDate && preparationTime ? (
      <CartPickUpField
        isCart={true}
        onChangeTimeHandler={updatePickUpHandler}
        time={pickUpTime}
        time_zone={time_zone}
        working_hours={working_hours}
        preparation_time={preparationTime}
        pickUpDate={pickUpDate}
        providerName={providerName}
        isDelivery={isDelivery}
        isDineIn={isDineIn}
      />
    ) : null;
  }

  return null;
};
