import React, { ReactNode } from 'react';
import { BaseButton, RectButton as RectButtonComponent, RectButtonProps } from 'react-native-gesture-handler';

import { isIOS } from 'services/PlatformService';

export const RectButton = (props: RectButtonProps & { children: ReactNode }) => {
  return isIOS ? <BaseButton {...props} /> : <RectButtonComponent {...props} />;
};
