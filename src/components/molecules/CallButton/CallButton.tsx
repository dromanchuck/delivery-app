import React from 'react';
import { Linking } from 'react-native';

import { NavigationButton, Icon, EIconsNames } from 'atoms';

interface IProps {
  phoneNumber: string;
  message: string;
}

export const CallButton = ({ phoneNumber, message }: IProps) => {
  const makeCall = async () => {
    Linking.openURL(`tel:${phoneNumber}`);
  };

  return (
    <NavigationButton onPress={makeCall} title={phoneNumber} message={message}>
      <Icon name={EIconsNames.phone} width={40} height={40} />
    </NavigationButton>
  );
};
