import React from 'react';
import { Switch } from 'react-native-gesture-handler';
import styled from 'styled-components';
import { Text, View } from 'react-native';

import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';

interface IProps {
  name: string;
  value: boolean;
  withBorder?: boolean;
  disabled?: boolean;
  fontFamily?: ReturnType<typeof getFontFamily>;
  onChange: (value: boolean) => void;
}

export const SwitchElement = ({
  name,
  value,
  withBorder = true,
  disabled = false,
  onChange,
  fontFamily = getFontFamily('AlegreyaSans'),
}: IProps) => {
  return (
    <SectionItemContainer withBorder={withBorder}>
      <SectionItemText style={{ fontFamily }}>{name}</SectionItemText>
      <Switch
        disabled={disabled}
        value={value}
        onValueChange={onChange}
        trackColor={{ false: COLORS.charcoal, true: COLORS.green }}
        ios_backgroundColor={COLORS.charcoal}
        thumbColor={COLORS.eggWhite}
      />
    </SectionItemContainer>
  );
};

const SectionItemText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 18px;
  line-height: 28px;
  color: ${COLORS.charcoal};
  flex: 1;
`;

const SectionItemContainer = styled(View)<{ withBorder?: boolean }>`
  flex-direction: row;
  border-bottom-width: ${({ withBorder = true }) => (withBorder ? 1 : 0)}px;
  border-bottom-color: ${COLORS.divider};
  padding: 16px 17px 16px 0;
  margin-left: 56px;
  align-items: center;
  justify-content: space-between;
`;
