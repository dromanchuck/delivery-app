import React, { ReactNode } from 'react';
import styled from 'styled-components';
import { View, TouchableOpacity, Text } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

interface IProps {
  title: string;
  message: string;
  children?: ReactNode;
  onPress: () => void;
}

export const NavigationButton = ({ onPress, children, title, message }: IProps) => {
  return (
    <Wrapper onPress={onPress} activeOpacity={0.8}>
      {children && <IconWrapper>{children}</IconWrapper>}
      <TextBlock>
        <Title>{title}</Title>
        <Message>{message}</Message>
      </TextBlock>
    </Wrapper>
  );
};

const Wrapper = styled(TouchableOpacity)`
  padding: 16px 17px;
  background: ${COLORS.charcoal};
  flex-direction: row;
  width: 100%;
`;

const IconWrapper = styled(View)`
  margin-right: 15;
  justify-content: center;
`;

const TextBlock = styled(View)`
  justify-content: center;
  width: ${wp('100%') - 160};
`;

const Title = styled(Text)`
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  font-size: 16px;
  line-height: 20px;
`;

const Message = styled(Text)`
  font-size: 12px;
  line-height: 20px;
  color: ${COLORS.charcoalLight};
  font-family: ${getFontFamily('AlegreyaSans', 400)};
`;
