import React from 'react';
import styled from 'styled-components';
import { View, Text, Switch as SwitchComponent } from 'react-native';

import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

interface IProps {
  title: string;
  subtitle: string;
  isActive: boolean;
  disabled?: boolean;
  onChange?: (value: boolean) => void;
}

export const NotificationRow = ({ title, subtitle, isActive, onChange, disabled }: IProps) => {
  return (
    <>
      <Wrapper>
        <TextWrapper>
          <Title>{title}</Title>
          <Subtitle>{subtitle}</Subtitle>
        </TextWrapper>
        <Switch
          trackColor={{ false: COLORS.charcoal, true: COLORS.tabasco }}
          thumbColor={COLORS.eggWhite}
          ios_backgroundColor={COLORS.charcoal}
          value={isActive}
          onValueChange={onChange}
          disabled={disabled}
        />
      </Wrapper>
      <Divider />
    </>
  );
};

const Wrapper = styled(View)`
  flex-direction: row;
  padding-top: 16;
  padding-bottom: 16;
  align-items: center;
`;

const TextWrapper = styled(View)`
  width: 80%;
`;

const Switch = styled(SwitchComponent)`
  position: absolute;
  right: 16;
`;

const Title = styled(Text)`
  font-size: 18px;
  line-height: 28px;
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  color: ${COLORS.charcoal};
`;

const Subtitle = styled(Text)`
  font-size: 14px;
  line-height: 20px;
  color: ${COLORS.charcoalLight};
  font-family: ${getFontFamily('AlegreyaSans', 400)};
`;

const Divider = styled(View)`
  height: 1;
  width: 100%;
  background: ${COLORS.divider};
`;
