import React, { ReactNode } from 'react';

import { TouchableOpacityProps, TouchableOpacity as TouchableOpacityIOS } from 'react-native';
import { TouchableNativeFeedback } from 'react-native-gesture-handler';

import { isIOS } from 'services/PlatformService';

interface IProps extends TouchableOpacityProps {
  children?: ReactNode;
  activeOpacity?: number;
  onPress: () => void;
}

export const TouchableOpacity = (props: IProps) => {
  return isIOS ? <TouchableOpacityIOS {...props} /> : <TouchableNativeFeedback {...props} />;
};
