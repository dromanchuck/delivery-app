import React, { memo, useState, useCallback } from 'react';
import styled from 'styled-components';
import { View, TouchableOpacity } from 'react-native';
import Animated, { Extrapolation, interpolate, useAnimatedStyle } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon, EIconsNames, LikeButton, Header as CoverHeader } from 'atoms';
import { useOnceCallback } from 'hooks';
import { COLORS } from 'core/constants';
import { ScreenHeader as Head } from 'molecules';
import { isIOS } from 'services/PlatformService';

import { PROVIDER_IMAGE_HEIGHT, SMALL_HEADER_HEIGHT } from './constants';

interface IProps {
  name: string;
  isGuest: boolean;
  favorite: boolean;
  scrollY: Animated.SharedValue<number>;
  goBack: () => void;
  addToFavorites: (favorite: boolean) => void;
  onSearch: () => void;
}

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);
const inputRange = [PROVIDER_IMAGE_HEIGHT, PROVIDER_IMAGE_HEIGHT + SMALL_HEADER_HEIGHT];

export const Header = memo(
  ({ goBack, addToFavorites: addToFavoritesAction, name, isGuest, favorite, onSearch, scrollY }: IProps) => {
    const [isFavorite, setFavorite] = useState(favorite);
    const onPressSearch = useCallback(onSearch, [onSearch]);

    const addToFavorites = useCallback(() => {
      addToFavoritesAction(isFavorite);
      setFavorite(!isFavorite);
    }, [isFavorite]);

    const goBackHandler = useOnceCallback(goBack);
    const insets = useSafeAreaInsets();

    const searchButtonStyle = useAnimatedStyle(() => {
      return {
        transform: [
          {
            translateX: interpolate(scrollY.value, inputRange, [0, 40], Extrapolation.CLAMP),
          },
        ],
      };
    }, [scrollY]);

    const likeStyle = useAnimatedStyle(() => {
      return {
        opacity: interpolate(
          scrollY.value,
          [PROVIDER_IMAGE_HEIGHT, PROVIDER_IMAGE_HEIGHT + SMALL_HEADER_HEIGHT],
          [1, 0],
        ),
      };
    }, [scrollY]);

    const headStyle = useAnimatedStyle(() => {
      return {
        transform: [
          {
            translateY: interpolate(
              scrollY.value,
              [PROVIDER_IMAGE_HEIGHT - SMALL_HEADER_HEIGHT, PROVIDER_IMAGE_HEIGHT],
              [-120, 0],
              Extrapolation.CLAMP,
            ),
          },
        ],
      };
    }, [scrollY]);

    return (
      <TopBar>
        <Head text={name} style={headStyle} />
        <HeadWrapper style={{ paddingTop: insets.top }}>
          <CoverHeader
            onPress={goBackHandler}
            transparent
            rightButton={
              <RightBlock>
                <Search activeOpacity={0.8} onPress={onPressSearch} style={!isGuest ? searchButtonStyle : undefined}>
                  <Icon name={EIconsNames.searchWhite} width={24} height={24} />
                </Search>
                {!isGuest && (
                  <Like activeOpacity={0.8} onPress={addToFavorites} style={likeStyle}>
                    <LikeButton isLiked={isFavorite} color={COLORS.eggWhite} width={24} height={24} />
                  </Like>
                )}
              </RightBlock>
            }>
            <Icon name={EIconsNames.arrow} width={24} height={24} onPress={goBackHandler} />
          </CoverHeader>
        </HeadWrapper>
      </TopBar>
    );
  },
);

const TopBar = styled(View)`
  width: 100%;
  position: absolute;
  z-index: 100;
`;

const RightBlock = styled(View)`
  flex-direction: row;
`;

const Like = styled(AnimatedTouchableOpacity)`
  width: 40;
  height: 40;
  align-items: center;
  justify-content: center;
`;

const Search = styled(AnimatedTouchableOpacity)`
  width: 40;
  height: 40;
  align-items: center;
  z-index: 100;
  justify-content: center;
`;

const HeadWrapper = styled(View)`
  position: absolute;
  z-index: 120;
  width: 100%;
  top: ${isIOS ? 5 : 0};
`;
