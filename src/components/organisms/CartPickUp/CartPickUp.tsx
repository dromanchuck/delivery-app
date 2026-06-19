import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useState, useRef } from 'react';
import { View } from 'react-native';
import BottomSheet from 'reanimated-bottom-sheet';
import 'moment-timezone';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import moment from 'moment';

import { IWorkingHours } from 'core';
import { COLORS } from 'core/constants';
import { useBottomSheet } from 'hooks';
import { BottomSheetHeader } from 'molecules';
import { Hint, Footer, Button, EButtonTheme } from 'atoms';
import { isOpenProviderSelectedTime, prepareWorkingHours } from 'helpers';
import { getDefaultPickupTime } from 'helpers/cart';

import { getDayDiffFromNow, sortByCurrentDay, formatWorkingHours } from './helpers';
import { TimeSelector } from './TimeSelector';
import { DateSelector } from './DateSelector';
import { DefaultTime } from './DefaultTime';
import { ErrorBoundary } from '../ErrorBoundary';

interface IProps {
  time_zone: string;
  pickUpTime: string;
  working_hours: IWorkingHours[];
  preparation_time: string;
  pickUpDate: string;
  isDifferentTimeZone?: boolean;
  providerName?: string;
  onChangeTime: (time: string, date: string) => void;
}

export const CartPickUp = forwardRef(
  (
    {
      pickUpTime: defaultPickUpTime,
      time_zone,
      working_hours,
      preparation_time,
      pickUpDate: defaultPickUpDate,
      isDifferentTimeZone = false,
      onChangeTime,
    }: IProps,
    ref,
  ) => {
    const { background, ...bottomSheetProps } = useBottomSheet();
    const { t } = useTranslation('cartPickUp');
    const { t: tCart } = useTranslation('cart');
    const currentDay = moment.tz(time_zone);
    const isMountedRef = useRef(false);

    const [pickUpTime, setPickUpTime] = useState(defaultPickUpTime);
    const [pickUpDate, setPickUpDate] = useState(defaultPickUpDate);

    const { workingHours: wh } = prepareWorkingHours(working_hours, time_zone);
    const workingHours = formatWorkingHours(wh);

    const dayDiff = getDayDiffFromNow(pickUpDate, time_zone);
    const pickUpTimeObj = moment(`${pickUpTime} ${pickUpDate}`, 'HH:mm DD/MM/YYYY');
    const isOpen = isOpenProviderSelectedTime(workingHours, pickUpTimeObj, time_zone);

    const sortedWH = sortByCurrentDay(currentDay.weekday(), workingHours);

    useEffect(() => {
      isMountedRef.current = true;
    }, [isMountedRef]);

    useEffect(() => {
      setPickUpTime(defaultPickUpTime);
      setPickUpDate(defaultPickUpDate);
    }, [defaultPickUpTime, setPickUpTime, defaultPickUpDate, setPickUpDate]);

    useImperativeHandle(ref, () => ({ show: bottomSheetProps.show, hide: bottomSheetProps.hide }));

    const onChangeTimeHander = useCallback(
      (time: string) => {
        setPickUpTime(time);
      },
      [setPickUpTime],
    );

    const onChangeDateHandler = useCallback(
      (date: string) => {
        setPickUpDate(date);
        const dateDiff = getDayDiffFromNow(date, time_zone);

        if (dateDiff === 0) {
          const pickupTime = getDefaultPickupTime({ time_zone, working_hours, preparation_time });

          setPickUpTime(pickupTime.pickUpTime);
          setPickUpDate(pickupTime.pickUpDate);
        }
      },
      [setPickUpDate, time_zone, working_hours, preparation_time, setPickUpTime, setPickUpDate],
    );

    const currentPickUpTime = moment(`${pickUpDate} ${pickUpTime}`, 'DD/MM/YYYY HH:mm');

    const onChangePickupTime = useCallback(() => {
      bottomSheetProps.hide();

      requestAnimationFrame(() => {
        onChangeTime(pickUpTime, pickUpDate);
      });
    }, [
      bottomSheetProps,
      dayDiff,
      setPickUpTime,
      defaultPickUpTime,
      time_zone,
      pickUpTime,
      pickUpDate,
      defaultPickUpDate,
      setPickUpDate,
    ]);

    const onCloseEnd = useCallback(() => {
      setPickUpTime(defaultPickUpTime);
      setPickUpDate(defaultPickUpDate);
    }, [defaultPickUpTime, defaultPickUpDate, setPickUpDate, setPickUpTime]);

    const renderContent = () => {
      return (
        <>
          <Container>
            {isDifferentTimeZone ? (
              <Hint bottomBorder>{`${t('Select the time in the local time zone')}(${currentDay.zoneAbbr()})`}</Hint>
            ) : null}
            <SelectorWrapper>
              <DateSelector time_zone={time_zone} pickUpDate={pickUpDate} onChange={onChangeDateHandler} />
              <TimeSelector
                pickUpTime={pickUpTime}
                onChange={onChangeTimeHander}
                providerActivity={sortedWH[dayDiff]?.providerActivity || []}
                dayDiff={dayDiff}
                preparationTime={preparation_time}
                time_zone={time_zone}
              />
            </SelectorWrapper>
            <Footer
              label={t('Earliest time possible')}
              valueComponent={
                <DefaultTime preparation_time={preparation_time} time_zone={time_zone} working_hours={working_hours} />
              }>
              <Button
                text={
                  dayDiff === 0
                    ? `${tCart(`today`)}, ${currentPickUpTime.format('HH:mm')}`
                    : dayDiff === 1
                    ? `${tCart(`tomorrow`)}, ${currentPickUpTime.format('HH:mm')}`
                    : `${currentPickUpTime.format('ddd MMM D, HH:mm')?.replace('.', '')}`
                }
                theme={EButtonTheme.red}
                width={91.5}
                onPress={onChangePickupTime}
                disabled={!isOpen}
              />
            </Footer>
          </Container>
        </>
      );
    };

    const renderHeader = useCallback(() => {
      return <BottomSheetHeader text={t('Select a time')} onPress={bottomSheetProps.hide} isDark />;
    }, [bottomSheetProps, t]);

    return isMountedRef.current ? (
      <ErrorBoundary>
        {background}
        <BottomSheet
          snapPoints={[0, isDifferentTimeZone ? 550 : 500]}
          initialSnap={0}
          renderHeader={renderHeader}
          renderContent={renderContent}
          {...bottomSheetProps}
          onCloseEnd={onCloseEnd}
        />
      </ErrorBoundary>
    ) : null;
  },
);

const Container = styled(View)`
  background: ${COLORS.charcoal};
  height: 100%;
`;

const SelectorWrapper = styled(View)`
  height: 268;
  flex-direction: row;
`;
