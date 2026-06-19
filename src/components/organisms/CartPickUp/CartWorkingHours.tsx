import React from 'react';
import styled from 'styled-components';
import { View, TouchableOpacity, Text } from 'react-native';
import { widthPercentageToDP } from 'react-native-responsive-screen';

import { useTranslation } from 'react-i18next';

import moment from 'moment';
import 'moment-timezone';
import i18next from 'i18next';

import { IWorkingHours } from 'core';
import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

interface IProps {
  workingHours: IWorkingHours[];
  activeDay: number;
  time_zone: string;
  setActiveDay: (index: number) => void;
}

export const CartWorkingHours = ({ workingHours, time_zone, setActiveDay, activeDay }: IProps) => {
  const { t } = useTranslation('cart');
  const currentDate = moment.tz(time_zone);

  moment.locale(i18next.language);

  return (
    <>
      <Days>
        {workingHours.map(({ day }: IWorkingHours, index: number) => {
          const isActive = activeDay === index;
          const monthDate = currentDate.clone().add(index, 'day');

          return (
            <DayWrapper key={day + index} isActive={isActive} activeOpacity={0.8} onPress={() => setActiveDay(index)}>
              <MonthDayWrapper isActive={isActive}>
                <MonthDate isActive={isActive}>{monthDate.date()}</MonthDate>
              </MonthDayWrapper>
              <Day isActive={isActive}>{monthDate.format('ddd')?.replace('.', '')}</Day>
            </DayWrapper>
          );
        })}
      </Days>
      <OpeningHoursWrapper>
        <Title>{t('Opening hours')}</Title>
        <TimeWrapper>
          {workingHours[activeDay]?.is24h ? (
            <Time>{t('All day')}</Time>
          ) : (
            <Time>
              {workingHours[activeDay]?.isWorkInCurrentDay
                ? workingHours[activeDay]?.timetable.reduce(
                    (acc: string, time: string, index: number) =>
                      acc ? `${acc}${index % 2 ? ', ' : ',\n'}${time}` : time,
                    '',
                  )
                : t('Closed')}
            </Time>
          )}
        </TimeWrapper>
      </OpeningHoursWrapper>
    </>
  );
};

interface IWrapper {
  isActive: boolean;
}

const Days = styled(View)`
  flex-direction: row;
  justify-content: space-around;
  margin-bottom: 8;
`;

const DayWrapper = styled(TouchableOpacity)<IWrapper>`
  border-radius: 64;
  height: 72;
  width: 40;
  justify-content: space-between;
  align-items: center;
  ${({ isActive }) => isActive && `background: ${COLORS.tabascoDark};`};
`;

const MonthDayWrapper = styled(View)<IWrapper>`
  width: 32;
  height: 32;
  align-items: center;
  justify-content: center;
  border-radius: 21;
  margin-top: 5;
  background: ${({ isActive }) => (isActive ? COLORS.eggWhite : 'transparent')};
`;

const Day = styled(Text)<IWrapper>`
  color: ${({ isActive }) => (isActive ? COLORS.eggWhite : COLORS.tabascoDark)};
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  text-transform: uppercase;
  margin-bottom: 20;
  margin-top: 6;
`;

const MonthDate = styled(Text)<IWrapper>`
  font-size: 14;
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  color: ${({ isActive }) => (isActive ? COLORS.tabasco : COLORS.eggWhite)};
`;

const Time = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  color: ${COLORS.eggWhite};
  margin-bottom: 20;
  text-align: center;
  font-size: 18px;
  line-height: 28px;
`;

const Title = styled(Text)`
  color: ${COLORS.tabascoDark};
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 16px;
  line-height: 20px;
`;

const OpeningHoursWrapper = styled(View)`
  align-items: center;
`;

const TimeWrapper = styled(View)`
  width: ${widthPercentageToDP(100)};
  align-items: center;
`;
