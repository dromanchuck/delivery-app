import React, { useState, useEffect } from 'react';
import { Text } from 'react-native';
import styled from 'styled-components';

import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';
import { getDefaultPickupTime } from 'helpers/cart';
import { IWorkingHours } from 'core';

import { getDayDiffFromNow } from './helpers';
import moment from 'moment';
import { useTranslation } from 'react-i18next';

interface IProps {
  time_zone: string;
  working_hours: IWorkingHours[];
  preparation_time: string;
}

export const DefaultTime = ({ time_zone, working_hours, preparation_time }: IProps) => {
  const { t } = useTranslation('cart');

  const [defaultPickUp, setDefaultPickUp] = useState(
    getDefaultPickupTime({ time_zone, working_hours, preparation_time }),
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setDefaultPickUp(getDefaultPickupTime({ time_zone, working_hours, preparation_time }));
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, [time_zone, working_hours, preparation_time, setDefaultPickUp]);

  const dayDiff = getDayDiffFromNow(defaultPickUp.pickUpDate, time_zone);
  const defaultPickUpObj = moment(`${defaultPickUp.pickUpTime} ${defaultPickUp.pickUpDate}`, 'HH:mm DD/MM/YYYY');

  return (
    <>
      <TimeText>
        {dayDiff === 0
          ? ``
          : dayDiff === 1
          ? `${t('tomorrow')}, `
          : dayDiff > 1
          ? defaultPickUpObj.format('ddd MMM D, ').replace('.', '')
          : ``}
        {defaultPickUp.pickUpTime}
      </TimeText>
    </>
  );
};

const TimeText = styled(Text)`
  line-height: 28px;
  font-size: 18px;
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  color: ${COLORS.eggWhite};
`;
