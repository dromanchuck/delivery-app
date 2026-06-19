import React from 'react';

import { Icon, EIconsNames } from 'atoms';
import { SCREEN_WIDTH } from 'services/PlatformService';

const ratio = 375 / 998;

export const ScreenPreloader = () => {
  return (
    <Icon
      style={{ top: -30 }}
      name={EIconsNames.providerPreloader}
      width={SCREEN_WIDTH}
      height={SCREEN_WIDTH / ratio}
    />
  );
};
