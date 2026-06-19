import React, { useState, useCallback, useEffect, useRef } from 'react';
import styled from 'styled-components';
import moment, { Moment } from 'moment';
import 'moment-timezone';
import { Portal } from 'react-native-paper';

import { View, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import i18next from 'i18next';

import { getFontFamily } from 'services/FontService';
import { IWorkingHours } from 'core';
import { Icon, EIconsNames } from 'atoms';
import { getTimeDiff } from 'helpers/cart';
import { COLORS } from 'core/constants';
import { CartField } from 'molecules';
import { ErrorBoundary } from 'organisms';
import { useMountState } from 'hooks';

import { CartPickUp } from '../CartPickUp';

interface IProps {
  time: string;
  time_zone: string;
  working_hours: IWorkingHours[];
  preparation_time: string;
  pickUpDate: string;
  hideChangeButton?: boolean;
  disabled?: boolean;
  providerName?: string;
  isCart?: boolean;
  isPickedUp?: boolean;
  isLoading?: boolean;
  isDelivery?: boolean;
  isDineIn?: boolean;
  onChangeTimeHandler: (time: string, date: string, startTime?: string) => void;
}

const getWeekDay = (diffDays: number, date: Moment) => {
  if (diffDays <= 0) {
    return '';
  }

  if (diffDays === 1) {
    return 'tomorrow';
  }

  if (diffDays > 1) {
    moment.locale(i18next.language);

    return date.format('dddd');
  }
};

export const CartPickUpField = ({
  time,
  disabled,
  time_zone,
  working_hours,
  preparation_time,
  pickUpDate,
  isCart = false,
  providerName,
  isPickedUp = false,
  hideChangeButton = false,
  isDelivery,
  isDineIn,
  onChangeTimeHandler,
}: IProps) => {
  const { t } = useTranslation('cart');
  const ref = useRef(null);
  const isMounted = useMountState();

  const today = moment(time, 'HH:mm');
  const date = moment(pickUpDate + ' ' + time, 'DD/MM/YYYY HH:mm');
  const dateWithTZ = moment(pickUpDate + ' ' + time, 'DD/MM/YYYY HH:mm').tz(time_zone);
  const diff = date.diff(today, 'day');
  const [_, preparationMinutes] = preparation_time.split(':');

  const [now, setNow] = useState(moment.tz(time_zone));

  useEffect(() => {
    const mask = 'HH:mm';

    const timer = setInterval(() => {
      const newNow = moment.tz(time_zone);

      if (newNow.format(mask) !== now.format(mask)) {
        setNow(newNow);
      }
    }, 3000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  const diffMinutes = getTimeDiff(now.format('HH:mm'), time, pickUpDate);

  const day = getWeekDay(diff, date);
  const isDifferentTimeZone = today.utcOffset() !== dateWithTZ.utcOffset();

  const isLessThanOneHour = isCart ? diffMinutes < 60 : diffMinutes >= 0 && diffMinutes < 60;
  const diffMin = diffMinutes < Number(preparationMinutes) && isCart ? Number(preparationMinutes) : Number(diffMinutes);

  const showShowPickUp = useCallback(() => {
    ref?.current?.show();

    if (disabled && !hideChangeButton) {
      return;
    }

    if (hideChangeButton) {
      return;
    }

    if (isCart) {
      const now = moment.tz(time_zone);
      const diffMinutes = getTimeDiff(now.format('HH:mm'), time, pickUpDate);
      const nowDate = moment().startOf('day');
      const currentDate = moment(pickUpDate, 'DD/MM/YYYY');

      if (diffMinutes < Number(preparationMinutes) || currentDate.diff(nowDate, 'days') < 0) {
        requestAnimationFrame(() =>
          onChangeTimeHandler(
            now.clone().add(Number(preparationMinutes), 'minutes').format('HH:mm'),
            nowDate.format('DD/MM/YYYY'),
            now.format('HH:mm'),
          ),
        );
      }
    }
  }, [preparationMinutes, pickUpDate, now, diffMinutes, ref]);

  const textColor = isCart ? COLORS.eggWhite : COLORS.charcoal;

  const title = isDelivery
    ? isCart
      ? t('Delivery time')
      : t('Approx')
    : isDineIn
    ? t('Arrival time')
    : isPickedUp
    ? t('Picked up at')
    : t('Pick up time');

  return (
    <ErrorBoundary>
      <CartField
        hideDivider={isCart ? !isDineIn : true}
        onPress={showShowPickUp}
        title={title}
        iconName={isCart ? EIconsNames.whiteCalendar : EIconsNames.calendar}
        iconSize={{ width: 24, height: 24 }}
        titleStyle={{ color: textColor }}
        style={isCart ? { backgroundColor: COLORS.charcoal } : undefined}
        dividerColor={isCart ? COLORS.charcoalMedium : undefined}
        rightChild={
          <TimeWrapper>
            <TimeContainer>
              <Time style={{ color: textColor }}>
                {isLessThanOneHour
                  ? diffMin === 0
                    ? t('now')
                    : `${diffMin >= 10 ? diffMin : `0${diffMin}`} ${t('min')}`
                  : time}
              </Time>
              {Boolean(day) && <Day style={{ color: textColor }}>{t(day)}</Day>}
            </TimeContainer>
            <ArrowWrapper>
              <Icon name={isCart ? EIconsNames.rightArrow : EIconsNames.rightArrowBlack} width={8} height={14} />
            </ArrowWrapper>
          </TimeWrapper>
        }
      />

      {isDifferentTimeZone && !isLessThanOneHour && (
        <MessageWrapper isCart={isCart}>
          <MessageIndicator />
          <Message style={{ color: textColor }}>
            {t('You see the local time of the shop')} ({dateWithTZ.zoneAbbr()})
          </Message>
        </MessageWrapper>
      )}
      {isMounted ? (
        <Portal>
          <CartPickUp
            ref={ref}
            pickUpTime={time}
            onChangeTime={onChangeTimeHandler}
            time_zone={time_zone}
            working_hours={working_hours}
            preparation_time={preparation_time}
            pickUpDate={pickUpDate}
            isDifferentTimeZone={isDifferentTimeZone}
            providerName={providerName}
          />
        </Portal>
      ) : null}
    </ErrorBoundary>
  );
};

const PickUpText = styled(Text)`
  color: ${COLORS.charcoal};
  font-size: 18px;
  line-height: 28px;
  font-family: ${getFontFamily('WorkSans')};
`;

const Time = styled(PickUpText)`
  font-size: 20px;
  line-height: 28px;
  text-transform: uppercase;
`;

const TimeWrapper = styled(View)`
  flex-direction: row;
`;

const Day = styled(Text)`
  position: absolute;
  top: 24;
  width: 100;
  text-transform: capitalize;
  text-align: center;
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  text-transform: uppercase;
`;

const MessageWrapper = styled(View)<{ isCart: boolean }>`
  align-items: center;
  width: 100%;
  height: 50;
  justify-content: center;
  flex-direction: row;
  background: ${({ isCart }) => (isCart ? COLORS.charcoal : COLORS.eggWhite)};
`;

const MessageIndicator = styled(View)`
  width: 2px;
  height: 24px;
  background: ${COLORS.tabasco};
  margin-right: 16;
`;

const Message = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 14px;
  line-height: 24px;
  color: ${COLORS.charcoal};
  margin-left: 5;
`;

const ArrowWrapper = styled(View)`
  align-items: center;
  justify-content: center;
  margin-left: 26;
`;

const TimeContainer = styled(View)`
  align-items: center;
`;
