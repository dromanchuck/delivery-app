import React from 'react';
import { View } from 'react-native';
import { Icon, EIconsNames } from 'atoms/Icon';
import styled from 'styled-components';

export const GuestAvatar = () => {
  return (
    <Container>
      <IconContainer>
        <Icon name={EIconsNames.guest} width={58} height={62} />
      </IconContainer>
    </Container>
  );
};

const Container = styled(View)`
  width: 72px;
  height: 72px;
`;

const IconContainer = styled(View)`
  position: absolute;
  bottom: 5px;
  left: 50%;
  transform: translateX(${-29}px);
`;
