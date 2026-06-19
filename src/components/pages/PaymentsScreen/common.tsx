import React from 'react';
import styled from 'styled-components';
import { View } from 'react-native';
import { heightPercentageToDP } from 'react-native-responsive-screen';

import { Button, EButtonTheme } from 'atoms';
import { isIOS } from 'services/PlatformService';

interface IProps {
  children: string;
  onPress: () => void;
}

export const AddNewButton = ({ onPress, children }: IProps) => (
  <AddNewButtonWrapper>
    <Button onPress={onPress} text={children} theme={EButtonTheme.red} width={94} />
  </AddNewButtonWrapper>
);

const AddNewButtonWrapper = styled(View)`
  position: absolute;
  bottom: ${isIOS ? heightPercentageToDP(12) : 130};
`;

export const ListContainer = styled(View)`
  align-self: center;
  align-items: center;
  height: ${heightPercentageToDP(70)};
  flex: 1;
`;
