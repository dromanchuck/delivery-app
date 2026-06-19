import React, { memo } from 'react';
import styled from 'styled-components';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { View, Text } from 'react-native';

import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

interface IProps {
  onPress: () => void;
  title: string;
  message: string;
}

export const ButtonAction = memo(({ onPress, title, message }: IProps) => {
  return (
    <LinkOpacity onPress={onPress} activeOpacity={0.8}>
      <Wrapper>
        <Title>{title}</Title>
        <Link>{message}</Link>
      </Wrapper>
    </LinkOpacity>
  );
});

const Wrapper = styled(View)`
  width: 100%;
  align-items: center;
`;

const Title = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  font-size: 16px;
  line-height: 28px;
  color: ${COLORS.charcoal};
`;

const LinkOpacity = styled(TouchableOpacity)`
  padding: 16px;
  background: ${COLORS.lightGray};
`;

const Link = styled(Title)`
  color: ${COLORS.green};
  margin-top: 4;
`;
