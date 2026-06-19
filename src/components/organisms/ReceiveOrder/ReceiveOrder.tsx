import React, { useState, useCallback, useEffect, forwardRef, useImperativeHandle, useRef } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

import styled from 'styled-components';
import { useTranslation } from 'react-i18next';

import BottomSheet, { BottomSheetBackdrop } from '@gorhom/bottom-sheet';

import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';
import { Button, EButtonTheme } from 'atoms';
import { isIOS } from 'services/PlatformService';
import { IDeliverySettings, IDineInSettings, ReceiveType } from 'core/types';
import { BottomSheetHeader } from 'molecules';

import { DeliveryConditions } from './DeliveryConditions';
import { ReceiveOrderItem } from './ReceiveOrderItem';

interface IProps {
  pickUpText: string;
  receiveType: ReceiveType;
  onPressOk: (receiveType: ReceiveType) => void;
  delivery_settings?: IDeliverySettings;
  currency: string;
  dine_in_settings?: IDineInSettings;
}

export const ReceiveOrder = forwardRef(
  (
    { pickUpText, receiveType: defaultReceiveType, onPressOk, delivery_settings, currency, dine_in_settings }: IProps,
    ref,
  ) => {
    const { t } = useTranslation('receiveOrder');
    const [firstPart, secondPart, thirdPart] = pickUpText.split('.');
    const [receiveType, setReceiveType] = useState(defaultReceiveType);
    const currentRef = useRef(null);

    useImperativeHandle(ref, () => ({
      show: currentRef?.current?.expand,
      hide: currentRef?.current?.close,
    }));

    useEffect(() => {
      setReceiveType(defaultReceiveType);
    }, [defaultReceiveType]);

    const onCloseHandler = useCallback(() => {
      currentRef?.current?.close();

      requestAnimationFrame(() => {
        setReceiveType(defaultReceiveType);
      });
    }, [defaultReceiveType, currentRef]);

    const onPressDelivery = useCallback(() => {
      setReceiveType(ReceiveType.delivery);
    }, [setReceiveType]);

    const onPressPickUp = useCallback(() => {
      setReceiveType(ReceiveType.pickUp);
    }, [setReceiveType]);

    const onPressDineIn = useCallback(() => {
      setReceiveType(ReceiveType.dineIn);
    }, [setReceiveType]);

    const onPressOkHandler = useCallback(() => {
      onPressOk(receiveType);
    }, [receiveType, onPressOk]);

    const renderButton = useCallback(
      () => <Button onPress={onPressOkHandler} text={t('ok')} theme={EButtonTheme.red} width={'85%'} />,
      [onPressOkHandler],
    );

    return (
      <>
        <Sheet
          ref={currentRef}
          snapPoints={[1, 630]}
          backdropComponent={BottomSheetBackdrop}
          handleIndicatorStyle={{ height: 3, backgroundColor: COLORS.divider }}
          handleStyle={{ backgroundColor: COLORS.charcoal, borderBottomWidth: 0 }}
          onChange={index => {
            index === 0 ? setReceiveType(defaultReceiveType) : undefined;
          }}>
          <BottomSheetHeader onPress={onCloseHandler} text={t('Receive order')} isDark hideDragIndicator />
          <Content>
            {delivery_settings?.is_enabled ? (
              <ReceiveOrderItem
                radioText={t('Have it delivered')}
                description={delivery_settings?.conditions}
                checked={receiveType === ReceiveType.delivery}
                onPress={onPressDelivery}>
                <DeliveryConditions delivery_settings={delivery_settings} currency={currency} />
              </ReceiveOrderItem>
            ) : null}
            <ReceiveOrderItem
              onPress={onPressPickUp}
              radioText={t('Pick up yourself')}
              checked={receiveType === ReceiveType.pickUp}
              description={`${firstPart}.`}>
              <Description>
                {secondPart}.{thirdPart}
              </Description>
            </ReceiveOrderItem>
            {dine_in_settings?.is_enabled ? (
              <ReceiveOrderItem
                onPress={onPressDineIn}
                radioText={t('Eat in the restaurant')}
                checked={receiveType === ReceiveType.dineIn}
                description={dine_in_settings?.conditions || ''}
              />
            ) : null}
            <ButtonWrapper>
              {isIOS ? (
                renderButton()
              ) : (
                <TouchableOpacity onPress={onPressOkHandler} activeOpacity={0.8}>
                  {renderButton()}
                </TouchableOpacity>
              )}
            </ButtonWrapper>
          </Content>
        </Sheet>
      </>
    );
  },
);

const Content = styled(View)`
  height: 560;
  background: ${COLORS.eggWhite};
`;

const ButtonWrapper = styled(View)`
  position: absolute;
  bottom: 0;
  width: 100%;
  align-items: center;
  z-index: 10;
  background: ${COLORS.lightGray};
  padding-top: 24;
  padding-bottom: 30;
`;

const Description = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoal};
`;

const Sheet = styled(BottomSheet)`
  background: ${COLORS.charcoal};
`;
