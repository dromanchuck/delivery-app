import React from 'react';
import styled from 'styled-components';
import { Text, View } from 'react-native';

interface IProps {
  name: string;
  value: number;
  unit: string;
}

export const NutritionStatRow = ({ name, value, unit }: IProps) => {
  return (
    <Row>
      <View>
        <Text>{name}</Text>
      </View>
      <Text>
        {value}
        {unit}
      </Text>
    </Row>
  );
};

const Row = styled(View)`
  position: relative;
  flex-direction: row;
  justify-content: space-between;
  padding: 16px 0;
  border-bottom-width: 2px;
  border-bottom-color: #f4f4f4;
`;
