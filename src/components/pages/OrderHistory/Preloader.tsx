import React from 'react';
import styled from 'styled-components';
import { View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

import { Icon, EIconsNames } from 'atoms';
import { SCREEN_WIDTH } from 'services/PlatformService';
import { COLORS } from 'core/constants';

export const Preloader = () => {
  return (
    <Wrapper>
      <Header />
      {[1, 2, 3, 4, 5, 6].map((_item, index) => (
        <Icon key={index} width={SCREEN_WIDTH} height={hp(23)} name={EIconsNames.orderHistoryPreloader} />
      ))}
    </Wrapper>
  );
};

const Wrapper = styled(View)`
  align-items: center;
`;

const Header = styled(View)`
  width: 195;
  height: 24;
  background: ${COLORS.lightGray};
  align-self: flex-start;
  margin-left: 16;
  margin-bottom: 16;
`;
