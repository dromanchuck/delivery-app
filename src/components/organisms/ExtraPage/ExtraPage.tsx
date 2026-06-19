import React, { ReactNode } from 'react';
import styled from 'styled-components';
import { View, Text } from 'react-native';

import { EIconsNames } from 'atoms';
import { InfoScreen } from 'atoms';
import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';
import { isIOS } from 'services/PlatformService';

interface IProps {
  title?: string;
  text?: string;
  icon?: EIconsNames;
  width?: number;
  height?: number;
  children?: ReactNode;
  statusError?: number;
}

export const ExtraPage = ({ title, text, icon, width, height, children, statusError }: IProps) => {
  return (
    <Wrapper>
      {Boolean(statusError) && <Status>{statusError}</Status>}
      <View style={{ marginLeft: isIOS ? 10 : 18 }}>
        <InfoScreen title={title} text={text} icon={icon} width={width} height={height} />
      </View>
      <Buttons>{children}</Buttons>
    </Wrapper>
  );
};

const Wrapper = styled(View)`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  position: relative;
`;

const Buttons = styled(View)`
  position: absolute;
  bottom: 0;
`;

const Status = styled(Text)`
  position: absolute;
  font-size: 107px;
  color: ${COLORS.divider};
  font-family: ${getFontFamily('WorkSans')};
  top: ${isIOS ? '53%' : '50%'};
  margin-top: -200px;
`;
