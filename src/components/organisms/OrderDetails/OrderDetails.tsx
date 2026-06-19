import React, { useState, useCallback } from 'react';
import BottomSheet from 'reanimated-bottom-sheet';

import Animated from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { heightPercentageToDP } from 'react-native-responsive-screen';

import { IAddress, IExtra } from 'core';
import { IPaymentMethod } from 'core/types';
import { BottomSheetHeader } from 'molecules';
import { useBottomSheet } from 'hooks';

import { renderContent } from './OrderDetailsContent';

export interface IOrderProduct {
  productId: number;
  productName: string;
  currency: string;
  price: number;
  count: number;
  imageUrl: string;
  extraProducts: IExtra[];
}

interface IProps {
  providerName: string;
  products: IOrderProduct[];
  totalSum: number;
  includedVat: number;
  currency: string;
  isCancelOrderDisabled: boolean;
  paymentMethod: IPaymentMethod;
  possibleToAbandon: boolean;
  grossSum: number;
  discountAmount: number;
  hideCancelButton: boolean;
  comment: string;
  needCutlery: boolean;
  isClose: boolean;
  tipsAmount: number;
  tipsPercent: number;
  deliveryAddress: IAddress;
  needBag: boolean;
  cancelOrder: () => void;
  abandonOrder: () => void;
}

export const DEFAULT_SNAP = heightPercentageToDP(92);
const HEADER_HEIGHT = 69;

export const OrderDetails = ({
  products,
  providerName,
  totalSum,
  includedVat,
  currency,
  isCancelOrderDisabled,
  paymentMethod,
  possibleToAbandon,
  discountAmount,
  hideCancelButton,
  grossSum,
  comment,
  tipsAmount,
  tipsPercent,
  needCutlery,
  deliveryAddress,
  needBag,
  abandonOrder,
  cancelOrder,
}: IProps) => {
  const [snapPoint, setSnapPoint] = useState(DEFAULT_SNAP);

  const bottomSheetProps = useBottomSheet();
  const { ref } = bottomSheetProps;
  const animatedValue = bottomSheetProps.callbackNode;

  const { t: tCommon } = useTranslation('common');
  const { t } = useTranslation('orderStatus');

  const opacity = Animated.interpolateNode(animatedValue, { inputRange: [0, 1], outputRange: [1, 0] });

  const onClose = useCallback(() => {
    ref.current?.snapTo(0);
    return true;
  }, [ref]);

  const abandonOrderHandler = useCallback(() => {
    onClose();
    abandonOrder();
  }, [onClose, abandonOrder]);

  const onLayout = useCallback(
    event => {
      if (products.length) {
        const nextSnap = event.nativeEvent.layout.height + HEADER_HEIGHT;

        if (nextSnap <= 80 || nextSnap > DEFAULT_SNAP) {
          setSnapPoint(DEFAULT_SNAP);
        } else {
          setSnapPoint(nextSnap);
        }

        setTimeout(() => {
          ref.current?.snapTo(0);
        }, 1000);
      }
    },
    [setSnapPoint, DEFAULT_SNAP, products, ref],
  );

  return (
    <>
      {bottomSheetProps.background}
      <BottomSheet
        {...bottomSheetProps}
        initialSnap={0}
        snapPoints={[70, snapPoint]}
        renderHeader={() => (
          <BottomSheetHeader onPress={onClose} text={t('Order details')} isDark hideBorder opacity={opacity} />
        )}
        renderContent={renderContent({
          opacity,
          t,
          tCommon,
          providerName,
          products: products?.filter(({ price }) => price > 0),
          onClose,
          totalSum,
          includedVat,
          currency,
          cancelOrder,
          isCancelOrderDisabled,
          paymentMethod,
          possibleToAbandon,
          abandonOrder: abandonOrderHandler,
          animatedValue,
          discountAmount,
          hideCancelButton,
          grossSum,
          comment,
          needCutlery,
          tipsAmount,
          tipsPercent,
          onLayout,
          snapPoint,
          deliveryAddress,
          needBag,
        })}
        enabledInnerScrolling={DEFAULT_SNAP <= snapPoint}
        enabledHeaderGestureInteraction={true}
      />
    </>
  );
};
