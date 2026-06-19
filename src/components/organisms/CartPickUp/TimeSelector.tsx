import React from 'react';
import { View } from 'react-native';
import styled from 'styled-components';

import { Picker } from 'atoms';
import { generateHours, generateMinutes, getPickerRange } from './helpers';
import { IWorkingHourTime } from 'core/types';

interface IProps {
  pickUpTime: string;
  providerActivity: IWorkingHourTime[];
  dayDiff: number;
  time_zone: string;
  preparationTime: string;
  onChange: (time: string) => void;
}

export const TimeSelector = ({
  pickUpTime,
  providerActivity,
  dayDiff,
  time_zone,
  preparationTime,
  onChange,
}: IProps) => {
  const [pickHours, pickMinutes] = pickUpTime.split(':');
  const [preparationHours, preparationMinutes] = preparationTime.split(':');

  const { generatedHours: hoursValues, generatedMinutes: minutesValues } = getPickerRange(
    providerActivity,
    dayDiff,
    time_zone,
    Number(preparationHours) * 60 + Number(preparationMinutes),
    Number(pickHours),
  );

  const hoursIndex = hoursValues.findIndex((item) => item === pickHours);
  const minutesIndex = minutesValues.findIndex((item) => item === pickMinutes);

  const onChangeHours = (hoursIndex: number) => {
    onChange(`${hoursValues[hoursIndex] || hoursValues[0]}:${minutesValues[minutesIndex] || minutesValues[0]}`);
  };

  const onChangeMinutes = (minutesIndex: number) => {
    onChange(`${hoursValues[hoursIndex] || hoursValues[0]}:${minutesValues[minutesIndex] || minutesValues[0]}`);
  };

  return (
    <Container>
      <Hours>
        <Picker
          values={hoursValues.length === 0 ? generateHours(0, 0) : hoursValues}
          selectedValue={hoursIndex}
          onValueChange={onChangeHours}
        />
      </Hours>
      <Minutes>
        <Picker
          values={hoursValues.length === 0 ? generateMinutes(0, 0) : minutesValues}
          selectedValue={minutesIndex}
          onValueChange={onChangeMinutes}
        />
      </Minutes>
    </Container>
  );
};

const Container = styled(View)`
  flex-direction: row;
  width: 100%;
`;

const Hours = styled(View)`
  width: 25%;
`;

const Minutes = styled(View)`
  width: 25%;
`;
