import React, { memo, useRef } from 'react';

import Animated, { interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

import styled from 'styled-components';
import LinearGradient from 'react-native-linear-gradient';
import { Text, View } from 'react-native';
import Image from 'react-native-fast-image';
import { useTranslation } from 'react-i18next';

import { main } from 'assets/img';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';

interface IProps {
  imageUrl: string;
  height: number;
  providerIconUrl: string;
  providerName: string;
  address: string;
  scrollY?: Animated.SharedValue<number>;
  isSmall?: boolean;
  has_delivery?: boolean;
  has_dine_in?: boolean;
}

const AnimatedGradient = Animated.createAnimatedComponent(LinearGradient);
const AnimatedImage = Animated.createAnimatedComponent(Image);

export const ProviderImage = memo(
  ({ imageUrl, scrollY, height, providerName, address, isSmall = false, has_delivery, has_dine_in }: IProps) => {
    const providerNameStyle = useRef(
      isSmall ? { fontSize: 24, lineHeight: 36, paddingTop: height - 90 } : { paddingTop: height - 104 },
    ).current;

    const addressStyle = useRef(isSmall ? { fontSize: 16, lineHeight: 20, paddingBottom: 17 } : { marginBottom: 17 })
      .current;

    const { t } = useTranslation('receiveOrder');
    const scrollValue = scrollY || useSharedValue(0);

    const imageStyle = useAnimatedStyle(() => {
      return {
        transform: [
          {
            scale: interpolate(scrollValue.value, [-20, 0, 20], [1.15, 1, 1]),
          },
        ],
        height,
      };
    }, [scrollY]);

    const shadowStyle = useAnimatedStyle(() => {
      return {
        transform: [
          {
            scale: interpolate(scrollValue.value, [-20, 0, 20], [1.15, 1, 1]),
          },
          { rotate: '180deg' },
        ],
        height,
      };
    }, [scrollY]);

    return (
      <>
        <ProviderImageBox style={imageStyle} source={imageUrl ? { uri: imageUrl } : main} />
        <ImageShadow
          style={shadowStyle}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 0, y: 1 }}
          colors={['rgba(36, 31, 33, 0.6)', 'rgba(36, 31, 33, 0.01)']}
        />
        <ProviderName numberOfLines={1} style={providerNameStyle}>
          {providerName}
        </ProviderName>
        {!isSmall ? (
          <Address numberOfLines={1} style={addressStyle}>
            {address}
          </Address>
        ) : (
          <Keyword>
            <KeywordsText>{t('Pick up')}</KeywordsText>
            {has_delivery && (
              <>
                <Dot />
                <KeywordsText>{t('Delivery')}</KeywordsText>
              </>
            )}
            {has_dine_in && (
              <>
                <Dot />
                <KeywordsText>{t('DineInCard')}</KeywordsText>
              </>
            )}
          </Keyword>
        )}
      </>
    );
  },
);

const ImageShadow = styled(AnimatedGradient)`
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
`;

const ProviderName = styled(Text)`
  color: ${COLORS.eggWhite};
  font-size: 36px;
  line-height: 48px;
  margin-top: 16;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  padding-left: 16;
`;

const Address = styled(Text)`
  color: ${COLORS.eggWhite};
  font-size: 16px;
  line-height: 20px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  padding-left: 16;
`;

const ProviderImageBox = styled(AnimatedImage)`
  position: absolute;
  width: 100%;
`;

const Dot = styled(View)`
  display: flex;
  align-items: center;
  width: 4px;
  height: 4px;
  border-radius: 25px;
  margin-right: 5px;
  background: ${COLORS.eggWhite};
`;

const KeywordsText = styled(Text)`
  margin-right: 5px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  color: ${COLORS.eggWhite};
  font-size: 16px;
  line-height: 20px;
`;

const Keyword = styled(View)`
  flex-direction: row;
  align-items: center;
  padding-left: 16;
  padding-bottom: 17;
`;
