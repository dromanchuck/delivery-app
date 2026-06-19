import React, { useCallback } from 'react';
import { View } from 'react-native';
import styled from 'styled-components';
import moment from 'moment';
import i18next from 'i18next';
import { useTranslation } from 'react-i18next';

import { Picker } from 'atoms';
import { getDayDiffFromNow } from './helpers';

interface IProps {
  time_zone: string;
  pickUpDate: string;
  onChange: (newDate: string) => void;
}

export const DateSelector = ({ time_zone, pickUpDate, onChange }: IProps) => {
  const { t } = useTranslation('cart');
  const currentDate = moment.tz(time_zone);
  const dayDiff = getDayDiffFromNow(pickUpDate, time_zone);

  moment.locale(i18next.language);

  const dateValues = new Array(5)
    .fill(1)
    .map((_, index) =>
      index === 0
        ? t('today')
        : index === 1
        ? t('tomorrow')
        : currentDate.clone().add(index, 'day').format('ddd MMM D')?.replace('.', ''),
    );

  const onChangeDayIndex = useCallback(
    (index) => {
      onChange(currentDate.clone().add(index, 'day').format('DD/MM/YYYY'));
    },
    [currentDate, onChange],
  );

  return (
    <Container>
      <Picker values={dateValues} selectedValue={dayDiff} onValueChange={onChangeDayIndex} />
    </Container>
  );
};

const Container = styled(View)`
  width: 50%;
`;
