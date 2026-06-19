import { COLORS } from 'core/constants';
import React, { memo } from 'react';
import { View, ActivityIndicator, StyleProp, ViewStyle } from 'react-native';

import styled from 'styled-components';

type IProps = {
  indicatorColor?: string;
  style?: StyleProp<ViewStyle>;
};

export const LoadingView = memo(({ style, indicatorColor = COLORS.charcoalMedium }: IProps) => {
  return (
    <Container style={style}>
      <ActivityIndicator color={indicatorColor} size="large" />
    </Container>
  );
});

export const Container = styled(View)`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  align-items: center;
  justify-content: center;
`;
