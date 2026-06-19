import React from 'react';
import { heightPercentageToDP, widthPercentageToDP } from 'react-native-responsive-screen';
import styled from 'styled-components';
import { View } from 'react-native';

import { Icon, EIconsNames } from 'atoms';
import { COLORS } from 'core/constants';

export const Preloader = () => {
  return (
    <PreloaderWrapper>
      {[1, 2, 3, 4].map(name => {
        return (
          <>
            <IconWrapper key={name}>
              <Icon
                name={EIconsNames.searchProviderPreloader}
                height={heightPercentageToDP(23)}
                width={widthPercentageToDP(95)}
              />
            </IconWrapper>
            <Divider />
          </>
        );
      })}
    </PreloaderWrapper>
  );
};

const PreloaderWrapper = styled(View)`
  width: 100%;
  height: 100%;
  margin-top: 24;
`;

const IconWrapper = styled(View)`
  align-items: flex-end;
`;

const Divider = styled(View)`
  margin: 16px 0;
  height: 1px;
  width: 100%;
  background-color: ${COLORS.divider};
`;
