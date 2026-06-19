import React from 'react';
import styled from 'styled-components';
import { View, Text } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

import { Icon, EIconsNames } from 'atoms/Icon';
import { isIOS } from 'services/PlatformService';
import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

interface IProps {
  title?: string;
  text?: string;
  icon?: EIconsNames;
  width?: number;
  height?: number;
  children?: any;
  isPositionCenter?: boolean;
}

export const InfoScreen = ({
  title,
  text,
  icon,
  width = 25,
  height = 25,
  children,
  isPositionCenter = true,
}: IProps) => {
  return (
    <Wrapper>
      <Content isPositionCenter={isPositionCenter}>
        <Box>{Boolean(icon) && icon && <Icon name={EIconsNames[icon]} width={width} height={height} />}</Box>
        {Boolean(title) && <Title>{title}</Title>}
        {Boolean(text) && <SubText>{text}</SubText>}
        {children}
      </Content>
    </Wrapper>
  );
};

const Wrapper = styled(View)`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: ${isIOS ? hp(8) : 400};
  width: 100%;
`;

const Content = styled(View)<{ isPositionCenter: boolean }>`
  align-items: center;
  margin-top: ${({ isPositionCenter }) => (isPositionCenter ? '-15%' : '-35%')};
`;

const Title = styled(Text)`
  font-size: 24px;
  line-height: 24px;
  color: ${COLORS.charcoal};
  padding: 28px 8% 8px;
  text-align: center;
  letter-spacing: 0.4px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
`;

const SubText = styled(Text)`
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoalLight};
  font-style: normal;
  font-weight: normal;
  padding: 0 8% 8px;
  min-width: 70%;
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  text-align: center;
`;

const Box = styled(View)`
  align-items: center;
`;
