import React from 'react';
import styled from 'styled-components';
import { View, StyleSheet } from 'react-native';
import PickerComponent from '@gregfrench/react-native-wheel-picker';

import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';
import { isIOS } from 'services/PlatformService';

interface IProps {
  values: string[];
  selectedValue: number;
  onValueChange: (value: number) => void;
}

export const Picker = ({ values, selectedValue, onValueChange }: IProps) => {
  return (
    <PickerContainer>
      <SelectedValueContainer />
      <PickerComponent
        style={styles.picker}
        lineColor={COLORS.charcoal}
        selectedValue={selectedValue}
        itemStyle={styles.pickerItem}
        onValueChange={onValueChange}
        itemSpace={30}>
        {values.map((value, i) => (
          <PickerComponent.Item label={value} value={i} key={i} />
        ))}
      </PickerComponent>
    </PickerContainer>
  );
};

const styles = StyleSheet.create({
  picker: { width: '100%', height: 236 },
  pickerItem: { color: COLORS.eggWhite, fontSize: 16, fontFamily: getFontFamily('WorkSans', 700), fontWeight: '700' },
});

const PickerContainer = styled(View)`
  width: 100%;
  height: 236;
`;

const SelectedValueContainer = styled(View)`
  background: ${COLORS.charcoalMedium};
  height: 35;
  width: 100%;
  position: absolute;
  top: ${isIOS ? 90 : 100};
`;
