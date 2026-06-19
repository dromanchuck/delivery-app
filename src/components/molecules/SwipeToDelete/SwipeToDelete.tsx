import React, { ReactNode } from 'react';
import Swipeable from 'react-native-gesture-handler/Swipeable';
import styled from 'styled-components';
import { View, TouchableOpacity } from 'react-native';

import { Icon, EIconsNames } from 'atoms';
import { COLORS } from 'core/constants';

interface IProps {
  children: ReactNode;
  disableSwipe?: boolean;
  onPress: () => void;
}

export const SwipeToDelete = ({ children, onPress, disableSwipe }: IProps) => {
  return (
    <Swipeable
      renderRightActions={() =>
        !disableSwipe ? (
          <>
            <Row />
            <Container activeOpacity={0.8} onPress={onPress}>
              <Circle>
                <Icon name={EIconsNames.trash} width={24} height={24} />
              </Circle>
            </Container>
          </>
        ) : null
      }>
      {children}
    </Swipeable>
  );
};

const Row = styled(View)`
  background-color: ${COLORS.lightGray};
  width: 100%;
  height: 100%;
  position: absolute;
`;

const Container = styled(TouchableOpacity)`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  width: 88px;
`;

const Circle = styled(View)`
  background: ${COLORS.tabasco};
  width: 40;
  height: 40;
  align-items: center;
  justify-content: center;
  border-radius: 120;
`;
