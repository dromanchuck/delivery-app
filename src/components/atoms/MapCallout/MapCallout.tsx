import React, { memo } from 'react';

import { Icon, EIconsNames } from '../Icon';
import styled from 'styled-components';
import { View } from 'react-native';
import { COLORS } from 'core/constants';

export const MapCallout = memo(({ children }) => {
  return (
    <Container>
      <ContentContainer>{children}</ContentContainer>
    </Container>
  );
});

const Container = styled(View)`
  box-shadow: 0px 4px 8px rgba(134, 134, 134, 0.3);
  width: 100%;
`;

const ContentContainer = styled(View)`
  background-color: ${COLORS.charcoal};
  margin-bottom: -2;
`;
