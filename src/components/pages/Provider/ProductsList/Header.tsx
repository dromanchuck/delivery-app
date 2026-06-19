import React, { memo } from 'react';
import styled from 'styled-components';
import { Text, ImageBackground } from 'react-native';

import LinearGradient from 'react-native-linear-gradient';

import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';
import { defaultCategory } from 'assets/img';
import { WINDOW_WIDTH } from 'services/PlatformService';

interface IProps {
  isFirst: boolean;
  categoryName: string;
  categoryImg?: string;
  description?: string;
}

export const Header = memo(({ categoryName, isFirst, categoryImg, description }: IProps) => {
  return (
    <>
      <HeadWrapper source={categoryImg ? { uri: categoryImg } : defaultCategory}>
        <Heading isFirst={isFirst}>{categoryName}</Heading>
        {Boolean(categoryImg) && (
          <Gradient
            start={{ x: 0.4, y: 0 }}
            end={{ x: 1, y: 0 }}
            colors={['rgba(36, 31, 33, 0.6)', 'rgba(36, 31, 33, 0.001)']}
          />
        )}
      </HeadWrapper>
      {description ? <Description numberOfLines={2}>{description}</Description> : null}
    </>
  );
});

const Heading = styled(Text)<{ isFirst: boolean }>`
  font-size: 18;
  font-family: ${getFontFamily('WorkSans')};
  color: ${COLORS.eggWhite};
  letter-spacing: -0.315px;
  text-transform: uppercase;
  position: relative;
  z-index: 2;
`;

const HeadWrapper = styled(ImageBackground)`
  padding: 20px 16px;
  height: 72px;
  width: 100%;
  justify-content: center;
  position: relative;
`;

const Gradient = styled(LinearGradient)`
  width: ${WINDOW_WIDTH};
  height: 72px;
  position: absolute;
  top: 0;
  left: 0;
`;

const Description = styled(Text)`
  padding: 16px;
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoal};
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  height: 80;
`;
