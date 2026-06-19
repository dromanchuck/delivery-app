import React, { useMemo } from 'react';
import styled from 'styled-components';

import { FlatList, RefreshControl } from 'react-native';
import Animated from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';

import { EIconsNames } from 'atoms';
import { PaymentListRow, StripeHint } from 'molecules';
import { ICard, NativeMethods, PaymentMethodType } from 'core';
import { isLastRow } from 'helpers';
import { ExtraPage } from 'organisms/ExtraPage';
import { AddNewButton, ListContainer } from './common';
import { SCREEN_WIDTH } from 'services/PlatformService';
import { COLORS } from 'core/constants';

export interface IPaymentsListProps {
  payments: ICard[] | null;
  nativePaymentMethod: NativeMethods | null;
  isRefreshing: boolean;
  defaultPaymentMethodType: PaymentMethodType;
  defaultCardId: string | null;
  onRefresh: () => void;
  onDelete: (id: string) => void;
  addNewCard: () => void;
  updateDefaultCard: (cardId: string) => void;
  setNativePaymentAsDefault: () => void;
}

const keyExtractor = (item: any) => {
  return String(item.id);
};

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);

export const PaymentsList = ({
  nativePaymentMethod,
  payments,
  isRefreshing,
  defaultPaymentMethodType,
  defaultCardId,
  onRefresh,
  onDelete,
  updateDefaultCard,
  setNativePaymentAsDefault,
  addNewCard,
}: IPaymentsListProps) => {
  const { t } = useTranslation('paymentsMethods');
  const animatedValue = useMemo(() => new Animated.Value(0), []);

  const { title, text, icon, width, height } = {
    title: t('No payment methods'),
    text: t(`Please add payment method`),
    icon: EIconsNames.emptyPaymentMethods,
    width: 124,
    height: 118,
  };

  const flatListStyles = {
    paddingBottom: 150,
  };

  const onDeleteHandler = (cardId: string) => () => {
    onDelete(cardId);
  };

  const updateDefaultCardHandler = (cardId: string) => () => {
    updateDefaultCard(cardId);
  };

  const isApplePay = defaultPaymentMethodType === PaymentMethodType.APPLE_PAY;
  const isGooglePay = defaultPaymentMethodType === PaymentMethodType.GOOGLE_PAY;

  const isCard =
    defaultPaymentMethodType === PaymentMethodType.NONE || defaultPaymentMethodType === PaymentMethodType.CARD;

  const onScroll = Animated.event([{ nativeEvent: { contentOffset: { y: animatedValue } } }]);

  return (
    <>
      <ListContainer>
        {payments?.length || nativePaymentMethod ? (
          <PaymentsListWrapper
            data={payments}
            showsVerticalScrollIndicator={false}
            keyExtractor={keyExtractor}
            contentContainerStyle={flatListStyles}
            refreshControl={
              <RefreshControl
                onRefresh={onRefresh}
                refreshing={isRefreshing}
                tintColor={COLORS.charcoalMedium}
                progressBackgroundColor={COLORS.charcoalMedium}
              />
            }
            ListHeaderComponent={
              nativePaymentMethod && (
                <>
                  <PaymentListRow
                    brand={nativePaymentMethod}
                    lastFour={''}
                    disableDeleting={true}
                    isDefault={isApplePay || isGooglePay || nativePaymentMethod === defaultCardId}
                    updateDefaultCard={setNativePaymentAsDefault}
                    hideBrandName={false}
                    lastRow={payments?.length === 0}
                    onPressDelete={() => {}}
                  />
                  {/* <PaymentListRow
                    brand={'PayPal'}
                    lastFour={''}
                    disableDeleting={true}
                    isDefault={false}
                    updateDefaultCard={setNativePaymentAsDefault}
                    hideBrandName={false}
                    lastRow={payments?.length === 0}
                    onPressDelete={() => {}}
                  /> */}

                  {payments?.length === 0 && <StripeHint />}
                </>
              )
            }
            onScroll={onScroll}
            renderItem={({ item, index }) => {
              const { id, brand, lastFour } = item as ICard;
              const isDefault = id === defaultCardId;
              const isLast = isLastRow(index, payments as ICard[]);
              return (
                <>
                  <PaymentListRow
                    brand={brand}
                    lastFour={lastFour}
                    isDefault={isCard && isDefault}
                    onPressDelete={onDeleteHandler(id)}
                    updateDefaultCard={updateDefaultCardHandler(id)}
                    lastRow={isLast}
                    hideBrandName={true}
                  />

                  {isLast && <StripeHint />}
                </>
              );
            }}
          />
        ) : (
          <ExtraPage title={title} text={text} icon={icon} width={width} height={height} />
        )}
        <AddNewButton onPress={addNewCard}>{t('Add new method')}</AddNewButton>
      </ListContainer>
    </>
  );
};

const PaymentsListWrapper = styled(AnimatedFlatList)`
  width: ${SCREEN_WIDTH};
`;
