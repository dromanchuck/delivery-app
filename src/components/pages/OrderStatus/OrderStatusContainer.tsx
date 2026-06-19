import React, { useCallback, useEffect, useState } from 'react';
import styled from 'styled-components';
import { useDispatch, useSelector } from 'react-redux';
import { StackNavigationProp } from '@react-navigation/stack';
import { ActivityIndicator, View } from 'react-native';
import moment from 'moment';
import 'moment-timezone';

import {
  IOrder,
  getCurrentOrder,
  changePickUpTime,
  markAsPickedUpAction,
  makeReorder,
  initProviders,
  IState,
} from 'core';

import {
  getProfile,
  selectCurrentOrder,
  selectIsOrderRefreshing,
  selectSearchProviders,
  selectusMakeOrderLoading,
} from 'core/selectors';

import { useOnceCallback } from 'hooks';
import { OrderDetails } from 'organisms';

import { OrderStatus } from './OrderStatus';
import { useOrderStatusError } from './useOrderStatusError';

interface IProps {
  navigation: StackNavigationProp<{ OrderHistory: undefined; RouteMap: undefined }>;
  route: { params: { id: number; isClose: boolean; fromPush?: boolean } };
}

export const OrderStatusContainer = ({ navigation, route }: IProps) => {
  const {
    params: { id, isClose, fromPush },
    params,
  } = route;

  const dispatch = useDispatch();
  const [isButtonShowed, setIsButtonShowed] = useState(true);
  const loading = useSelector(({ loading }: IState) => loading.MAKE_REORDER);
  const currentOrder = useSelector(selectCurrentOrder);
  const { vessel_holder_id } = useSelector(getProfile);
  const order = Number(currentOrder?.id) === Number(id) ? { ...params, ...currentOrder } : params;

  useOrderStatusError();

  useEffect(() => {
    dispatch(getCurrentOrder({ orderId: id, providerId: order?.provider_id, withRefreshing: false }));
  }, [id, getCurrentOrder, dispatch]);

  const isRefreshing = useSelector(selectIsOrderRefreshing);
  const isMakeOrderLoading = useSelector(selectusMakeOrderLoading);
  const { isLoading } = useSelector(selectSearchProviders);

  const goBack = useCallback(() => {
    if (fromPush && isLoading) {
      dispatch(initProviders());
    }

    if (isClose) {
      navigation.navigate('Providers');
    } else {
      navigation.goBack();
    }
  }, [dispatch, navigation, initProviders, fromPush]);

  const onChangePickUpTime = (prevTime: string, orderId: number) => (time: string, date: string) => {
    dispatch(changePickUpTime({ time, prevTime, orderId, time_zone: order?.provider_time_zone, date }));
  };

  const makeReorderHandler = useOnceCallback(() => dispatch(makeReorder(order)), loading);

  const goToMap = useCallback(() => {
    navigation.navigate('RouteMap');
  }, [navigation]);

  if (order && order.pickup_time) {
    const {
      id: currentOrderId,
      pickup_time,
      provider_name,
      pickup_number,
      provider_icon_url,
      provider_on_map_url,
      provider_id,
      status,
      location_name,
      order_items,
      provider_time_zone,
      rated,
      can_be_rated,
      working_hours,
      preparation_time,
      country,
      address,
      zip,
      email,
      phone,
      provider_logo_url,
      type,
      coordinates,
    } = order as IOrder;

    const date = moment(pickup_time).tz(provider_time_zone);
    const currentTime = date.format('HH:mm');
    const currentDate = moment().tz(provider_time_zone);
    const isComplaintPossible = currentDate.diff(date, 'hours') <= 72;

    const onRefresh = () => {
      dispatch(getCurrentOrder({ orderId: id, providerId: order?.provider_id }));
    };

    const onPressPickedUp = () => {
      setIsButtonShowed(false);
      dispatch(markAsPickedUpAction(currentOrderId));
    };

    return (
      <>
        <OrderStatus
          orderID={currentOrderId}
          orderItems={order_items}
          pickUpTime={currentTime}
          providerName={provider_name}
          pickUpNumber={pickup_number}
          goToMap={goToMap}
          preparationStatus={status}
          mapImgUrl={provider_on_map_url || ''}
          goBack={goBack}
          onChangePickUp={onChangePickUpTime(pickup_time, id)}
          locationName={location_name as string}
          onPressPickedUp={onPressPickedUp}
          onRefresh={onRefresh}
          refreshing={isRefreshing}
          time_zone={provider_time_zone}
          rated={rated}
          can_be_rated={can_be_rated}
          providerLogo={provider_icon_url}
          providerID={provider_id}
          isButtonShowed={isButtonShowed}
          working_hours={working_hours}
          preparation_time={preparation_time}
          pickUpDate={date.format('DD/MM/YYYY')}
          country={country}
          address={address}
          zip={zip}
          email={email}
          phone={phone}
          isComplaintPossible={isComplaintPossible}
          isClose={isClose}
          makeReorder={makeReorderHandler}
          isMakeOrderLoading={isMakeOrderLoading}
          provider_logo_url={provider_logo_url}
          type={type}
          vessel_holder_id={vessel_holder_id}
          coordinates={coordinates}
        />

        <OrderDetails isClose={isClose} />
      </>
    );
  }

  return (
    <Wrapper>
      <ActivityIndicator size="large" color="black" />
    </Wrapper>
  );
};

const Wrapper = styled(View)`
  width: 100%;
  height: 100%;
  position: absolute;
  align-items: center;
  justify-content: center;
`;
