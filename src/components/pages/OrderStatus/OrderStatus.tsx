import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import styled from 'styled-components';
import { StatusBar, View, Text, RefreshControl } from 'react-native';
import { useTranslation } from 'react-i18next';
import { widthPercentageToDP } from 'react-native-responsive-screen';
import { ScrollView, TouchableOpacity } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';
import 'moment-timezone';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Portal } from 'react-native-paper';
import { useSelector } from 'react-redux';

import { ScreenHeader, ProviderLocation, OrderCurrentState, CartField } from 'molecules';
import { Icon, EIconsNames, Button, EButtonTheme } from 'atoms';
import { CartPickUpField, QrCodeMenu } from 'organisms';
import { getFontFamily } from 'services/FontService';
import { IWorkingHours, ICoordinates } from 'core';
import { PreparationStatuses } from 'core/types';
import { changeOrderSet, COLORS, hideButtonsSet, typesOfOrderReceipt } from 'core/constants';
import { isIOS, SCREEN_WIDTH } from 'services/PlatformService';
import { useBottomSheet } from 'hooks';
import { selectedIsPaymentMethodAdded } from 'core/selectors';
import { SCREENS } from 'navigation/constants';

import { ButtonAction } from './ButtonAction';
import { OrderNumber } from './OrderNumber';
import { content } from './constants';

interface IProps {
  orderID: number;
  pickUpTime: string;
  pickUpNumber: string;
  mapImgUrl: string;
  locationName: string;
  providerName: string;
  providerLogo: string;
  preparationStatus: PreparationStatuses;
  refreshing: boolean;
  time_zone: string;
  rated: boolean;
  can_be_rated: boolean;
  providerID: number;
  orderItems: any;
  isButtonShowed: boolean;
  working_hours: IWorkingHours[];
  preparation_time: string;
  pickUpDate: string;
  country: string;
  address: string;
  zip: string;
  email: string;
  isComplaintPossible: boolean;
  isClose: boolean;
  isMakeOrderLoading: boolean;
  provider_logo_url: string;
  phone: string;
  type: string;
  vessel_holder_id: string;
  coordinates: ICoordinates;
  onPressPickedUp: () => void;
  goToMap: () => void;
  onChangePickUp: (time: string, date: string) => void;
  goBack: () => void;
  onRefresh: () => void;
  makeReorder: () => void;
}

const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);

export const OrderStatus = ({
  pickUpTime,
  pickUpNumber,
  mapImgUrl,
  locationName,
  providerName,
  orderItems,
  preparationStatus,
  refreshing,
  time_zone,
  rated,
  can_be_rated,
  providerLogo,
  providerID,
  orderID,
  isButtonShowed,
  working_hours,
  preparation_time,
  pickUpDate,
  country,
  address,
  zip,
  email,
  phone,
  isComplaintPossible,
  isClose,
  isMakeOrderLoading,
  provider_logo_url,
  type,
  vessel_holder_id,
  coordinates,
  onChangePickUp,
  goBack,
  onPressPickedUp,
  makeReorder,
  onRefresh,
}: IProps) => {
  const { t } = useTranslation('orderStatus');
  const navigation = useNavigation();
  const [time, setTime] = useState(pickUpTime);
  const [date, setDate] = useState(pickUpDate);
  const isDelivery = type === 'DELIVERY';
  const isDineIn = type === 'DINE_IN';
  const isPaymentMethodAdded = useSelector(selectedIsPaymentMethodAdded);
  const isAvailibleToChangeTime = changeOrderSet.has(preparationStatus);
  const hideChangeButton = hideButtonsSet.has(preparationStatus);
  const isFinished = preparationStatus && preparationStatus === PreparationStatuses.FINISHED;
  const isPickedUp = preparationStatus === PreparationStatuses.PICKED_UP;
  const mountedRef = useRef(false);

  const canReorder = [
    PreparationStatuses.PICKED_UP,
    PreparationStatuses.ABANDONED,
    PreparationStatuses.EXPIRED,
    PreparationStatuses.CANCELED_BY_CUSTOMER,
  ].includes(preparationStatus);

  const iconSize = isClose ? { width: 12, height: 12 } : { width: 24, height: 24 };
  const scrollY = useMemo(() => new Animated.Value(0), []);
  const onScroll = Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }]);
  const insets = useSafeAreaInsets();
  const bottomSheetOptions = useBottomSheet();

  const onChangePickUpTime = useCallback(
    (time: string, date: string) => {
      setTime(time);
      setDate(date);

      onChangePickUp(time, date);
    },
    [setTime, setDate, onChangePickUp],
  );

  useEffect(() => {
    setTime(pickUpTime);
    setDate(pickUpDate);
  }, [pickUpTime, pickUpDate]);

  useEffect(() => {
    requestAnimationFrame(() => {
      mountedRef.current = true;
    });
  }, [mountedRef]);

  const onPressRateOrder = useCallback(
    () =>
      navigation.navigate('RateOrder', {
        orderID,
        orderProducts: orderItems,
        providerID,
        providerLogo,
        providerName,
        status: preparationStatus,
        backgroundImage: provider_logo_url,
      }),
    [orderID, orderItems, providerID, providerLogo, providerName, preparationStatus, navigation, provider_logo_url],
  );

  const onPressComplaint = useCallback(() => {
    navigation.navigate('Complaint', {
      pickUpNumber,
      orderId: orderID,
      country,
      providerName,
      address,
      zip,
      email,
      phone,
    });
  }, [pickUpNumber, orderID, country, providerName, address, zip, email, phone, navigation]);

  const onAddPaymentPress = useCallback(() => {
    navigation.navigate(SCREENS.PaymentsScreen);
  }, [navigation]);

  return (
    <Wrapper>
      {isIOS ? <RedBackground /> : null}
      <StatusBar barStyle="light-content" />
      <ScreenHeader text={t('Order Status')} onPress={goBack} scrollY={scrollY}>
        <Icon name={isClose ? EIconsNames.close : EIconsNames.arrow} {...iconSize} />
      </ScreenHeader>
      <ScrollWrapper
        scrollEventThrottle={16}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        onScroll={onScroll}
        contentContainerStyle={{ paddingBottom: isIOS ? 140 : 150 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={COLORS.eggWhite}
            progressBackgroundColor={COLORS.eggWhite}
          />
        }>
        <Content>
          <OrderNumber pickUpNumber={pickUpNumber} isDelivery={isDelivery} />
          <OrderState>
            <OrderCurrentState preparationStatus={preparationStatus} type={type} />
            {!rated && can_be_rated && PreparationStatuses.PICKED_UP === preparationStatus && (
              <RateProduct onPress={onPressRateOrder}>
                <RateText>{t('Rate Now')}</RateText>
              </RateProduct>
            )}
          </OrderState>
          <CartField
            iconName={typesOfOrderReceipt[type]}
            title={t(content[type].title)}
            subtitle={t(content[type].subtitle)}
            rightChild={<View />}
            iconSize={{ width: 24, height: 24 }}
          />
          {preparation_time && (
            <>
              <CartPickUpField
                time={time}
                onChangeTimeHandler={onChangePickUpTime}
                disabled={!isAvailibleToChangeTime}
                time_zone={time_zone}
                working_hours={working_hours}
                preparation_time={preparation_time}
                pickUpDate={date}
                providerName={providerName}
                isPickedUp={isPickedUp}
                hideChangeButton={hideChangeButton}
                isDelivery={isDelivery}
                isDineIn={isDineIn}
              />
              <Divider />
            </>
          )}

          <CartField
            iconName={EIconsNames.QR}
            title={t('Your QR Code')}
            subtitle={t('For your reusable dishes')}
            iconSize={{ width: 24, height: 24 }}
            iconColor={COLORS.charcoal}
            onPress={bottomSheetOptions.show}
          />

          {preparation_time && mountedRef.current && (
            <ProviderLocation
              mapImgUrl={mapImgUrl}
              locationName={locationName}
              providerName={providerName}
              coordinates={coordinates}
              providerLogo={providerLogo}
            />
          )}
          <InnerWrapper>
            <BtnWrapper>
              {isComplaintPossible && preparationStatus && isPickedUp && (
                <ButtonActionWrapper>
                  <ButtonAction
                    onPress={onPressComplaint}
                    title={t('Having a problem with this order?')}
                    message={t('Make a complaint')}
                  />
                </ButtonActionWrapper>
              )}
            </BtnWrapper>
          </InnerWrapper>
        </Content>
      </ScrollWrapper>
      {isFinished ? (
        isButtonShowed && type !== 'DELIVERY' ? (
          <PickedUpButton>
            <Button text={t('Picked Up my order')} onPress={onPressPickedUp} theme={EButtonTheme.green} />
          </PickedUpButton>
        ) : null
      ) : null}
      {canReorder ? (
        <PickedUpButton>
          <Button
            isLoading={isMakeOrderLoading}
            text={t('Order again')}
            onPress={makeReorder}
            theme={EButtonTheme.yellow}
          />
        </PickedUpButton>
      ) : null}
      {mountedRef.current ? (
        <Portal>
          <QrCodeMenu
            code={vessel_holder_id}
            url={vessel_holder_id}
            bottomOffset={insets.bottom}
            bottomSheetOptions={bottomSheetOptions}
            isPaymentMethodAdded={isPaymentMethodAdded}
            onAddPaymentPress={onAddPaymentPress}
          />
        </Portal>
      ) : null}
    </Wrapper>
  );
};

const Wrapper = styled(View)`
  height: 100%;
  ${isIOS ? `background: ${COLORS.eggWhite}` : ''}
`;

const Content = styled(View)`
  ${isIOS ? `background:${COLORS.eggWhite};` : ''}
`;

const InnerWrapper = styled(View)`
  width: ${widthPercentageToDP(91.5)};
  margin: 0 auto;
`;

const OrderState = styled(View)`
  padding: 20px;
  background: ${COLORS.charcoal};
`;

const ScrollWrapper = styled(AnimatedScrollView)`
  height: 100%;
`;

const PickedUpButton = styled(Animated.View)`
  margin-top: 32px;
  width: 100%;
  align-items: center;
  justify-content: center;
  position: absolute;
  bottom: ${isIOS ? 100 : 113};
`;

const RateProduct = styled(TouchableOpacity)`
  background-color: ${COLORS.charcoal};
  align-items: center;
  padding: 10px 0;
  border-width: 1px;
  border-color: ${COLORS.charcoalLight};
  margin-top: 20;
`;

const RateText = styled(Text)`
  font-family: ${getFontFamily('WorkSans', 700)};
  font-size: 16px;
  line-height: 24px;
  text-transform: uppercase;
  color: ${COLORS.eggWhite};
`;

const BtnWrapper = styled(View)`
  margin-top: 24px;
`;

const ButtonActionWrapper = styled(View)`
  margin-bottom: 16px;
`;

const Divider = styled(View)`
  width: ${SCREEN_WIDTH - 72};
  height: 1;
  background: ${COLORS.divider};
  align-self: flex-end;
`;

const RedBackground = styled(View)`
  background: ${COLORS.tabasco};
  position: absolute;
  top: 0;
  width: 100%;
  height: 50%;
`;
