import React, { useState, useCallback, useRef } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import { CartField } from 'molecules';
import { EIconsNames, Icon } from 'atoms';
import { COLORS } from 'core/constants';
import { ReceiveOrder } from 'organisms';
import { selectCurrentProvider } from 'core/selectors';
import { IProvider, setProviderDelivery } from 'core';
import { ReceiveType } from 'core/types';
import { Portal } from 'react-native-paper';

export const DeliveryField = () => {
  const { t } = useTranslation('common');
  const { t: tReceiveOrder } = useTranslation('receiveOrder');
  const provider = useSelector(selectCurrentProvider) as IProvider;
  const dispatch = useDispatch();

  const ref = useRef(null);

  const receiveType = provider?.receiveType;
  const delivery_settings = provider?.delivery_settings;
  const currency = provider?.currency;
  const dine_in_settings = provider?.dine_in_settings;

  const showRecieveOrderHandler = useCallback(() => {
    ref?.current?.show();
  }, [ref]);

  const setProviderDeliveryAction = useCallback(
    (receiveType: ReceiveType) => {
      ref?.current?.hide();

      requestAnimationFrame(() =>
        dispatch(
          setProviderDelivery({
            providerId: provider?.id,
            receiveType,
          }),
        ),
      );
    },
    [dispatch, provider.id, ref],
  );

  const titles = {
    [ReceiveType.delivery]: t('Have the order delivered'),
    [ReceiveType.pickUp]: t('Pick up the order yourself'),
    [ReceiveType.dineIn]: t('Eat the order in the restaurant'),
  };

  const subTitles = {
    [ReceiveType.delivery]: t('Your order will be delivered to you'),
    [ReceiveType.pickUp]: t('Pick up yourself and save the environment'),
    [ReceiveType.dineIn]: t('The order will be served in the restaurant'),
  };

  const icons = {
    [ReceiveType.delivery]: EIconsNames.delivery,
    [ReceiveType.pickUp]: EIconsNames.pickedUp,
    [ReceiveType.dineIn]: EIconsNames.dineIn,
  };

  return (
    <>
      <Container
        title={titles[receiveType]}
        onPress={showRecieveOrderHandler}
        subtitle={subTitles[receiveType]}
        hideDivider>
        <Icon name={icons[receiveType]} width={24} height={24} color={COLORS.charcoal} />
      </Container>
      <Portal>
        <ReceiveOrder
          ref={ref}
          pickUpText={tReceiveOrder('pickup')}
          onPressOk={setProviderDeliveryAction}
          receiveType={receiveType}
          delivery_settings={delivery_settings}
          currency={currency}
          dine_in_settings={dine_in_settings}
        />
      </Portal>
    </>
  );
};

const Container = styled(CartField)``;
