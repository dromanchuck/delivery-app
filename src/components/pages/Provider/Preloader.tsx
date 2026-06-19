import React from 'react';
import { View } from 'react-native';
import styled from 'styled-components';

import { Icon, EIconsNames } from 'atoms';
import { COLORS } from 'core/constants';
import { SCREEN_WIDTH } from 'services/PlatformService';
const ratio = 375 / 149;

export const Preloader = () => {
  return (
    <IconListWrapper>
      <NameBlock />
      <View>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(_item => (
          <ProductCardIconWrapper key={_item}>
            <Icon name={EIconsNames.preloaderProductCard} width={SCREEN_WIDTH} height={SCREEN_WIDTH / ratio} />
            <Divider />
          </ProductCardIconWrapper>
        ))}
      </View>
    </IconListWrapper>
  );
};

const IconListWrapper = styled(View)``;

const NameBlock = styled(View)`
  width: 121;
  height: 17;
  background: ${COLORS.lightGray};
  margin-left: 20;
  margin-top: 20;
`;

const ProductCardIconWrapper = styled(View)``;

const Divider = styled(View)`
  width: 100%;
  height: 1;
  margin-left: 16;
`;
