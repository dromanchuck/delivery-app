import React, { useState, useCallback } from 'react';
import styled from 'styled-components';

import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  useAnimatedReaction,
  withTiming,
  runOnJS,
  useAnimatedRef,
} from 'react-native-reanimated';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ICategories } from 'core';
import { isIOS, SCREEN_WIDTH } from 'services/PlatformService';
import { ProviderTab } from './ProviderTab';
import { COLORS } from 'core/constants';
import { DESCRIPTION_OFFSET, PROVIDER_IMAGE_HEIGHT } from '../constants';

interface IProps {
  categories: ICategories[];
  scrollY: Animated.SharedValue<number>;
  categoryMeasurement: number[];
  onTabPress: (index: number) => void;
}

export const TabBar = ({ categories, scrollY, onTabPress, categoryMeasurement }: IProps) => {
  const [tabsMeasurement, setTabsMeasurement] = useState<number[]>(
    categories.map((category, index) => {
      if (index === 0 && category.name === 'Favorites') {
        return 30;
      }

      return 0;
    }),
  );

  const [isMeasured, setIsMeasured] = useState(false);
  const selectedIndex = useSharedValue(0);

  const scrollCategoriesRef = useAnimatedRef();

  const onLayout = useCallback(
    (idx: number) => (width: number) => {
      tabsMeasurement[idx] = width;

      const isAllMeasured = tabsMeasurement.every(item => item > 0);

      if (isAllMeasured && !isMeasured) {
        const cloned = [...tabsMeasurement];

        setIsMeasured(true);
        setTabsMeasurement([...cloned]);
      }
    },
    [tabsMeasurement, isMeasured, setIsMeasured, setTabsMeasurement],
  );

  const wrapperStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: interpolate(
            scrollY.value,
            [PROVIDER_IMAGE_HEIGHT + DESCRIPTION_OFFSET, PROVIDER_IMAGE_HEIGHT + DESCRIPTION_OFFSET + 50],
            [-150, 0],
            Extrapolation.CLAMP,
          ),
        },
      ],
    };
  }, [scrollY]);

  const onTabPressHandler = useCallback((idx: number) => () => onTabPress(idx), [onTabPress]);
  const { top } = useSafeAreaInsets();
  const isFullyMeasured = categories.length >= 2 && tabsMeasurement.length === categories.length && isMeasured;

  const indicatorStyle = useAnimatedStyle(() => {
    return {
      width: isFullyMeasured
        ? interpolate(
            selectedIndex.value,
            categories.map((_, i) => i),
            categories.map((_, index) => tabsMeasurement[index]),
            Extrapolation.CLAMP,
          )
        : selectedIndex.value,
      transform: [
        {
          translateX: isFullyMeasured
            ? interpolate(
                selectedIndex.value,
                categories.map((_tab, i) => i),
                tabsMeasurement.map((_, i) => {
                  return tabsMeasurement.filter((_measurement, j) => j < i).reduce((acc, m) => acc + m, 0) + 10 * i;
                }),
              )
            : selectedIndex.value,
        },
      ],
    };
  }, [tabsMeasurement, categories, isFullyMeasured]);

  useAnimatedReaction(
    () => {
      return scrollY.value;
    },
    data => {
      if (isFullyMeasured) {
        categoryMeasurement.forEach((item, index, arr) => {
          if (index === categoryMeasurement.length - 1 && data >= item) {
            selectedIndex.value = withTiming(index);
            return;
          }

          if (data >= item && arr[index + 1] > data) {
            selectedIndex.value = withTiming(index);
          }
        });
      }
    },
    [categoryMeasurement, selectedIndex, isFullyMeasured, scrollY],
  );

  const scrollToOffset = (index: number) => {
    const scrollOffset = tabsMeasurement.reduce((acc, curr, idx) => (idx >= index ? acc : acc + curr + 10), 0);
    scrollCategoriesRef?.current?.scrollTo({ x: scrollOffset });
  };

  useAnimatedReaction(
    () => {
      return selectedIndex.value;
    },
    index => {
      runOnJS(scrollToOffset)(index);
    },
    [selectedIndex],
  );

  return (
    <Wrapper
      horizontal={true}
      showsHorizontalScrollIndicator={false}
      ref={scrollCategoriesRef}
      scrollEventThrottle={0}
      style={[{ top: isIOS ? top + 54 : 54 }, wrapperStyle]}
      contentContainerStyle={{ paddingRight: 15, alignItems: 'center' }}>
      <Indicator style={indicatorStyle} />
      {categories.map((category, idx) => (
        <ProviderTab
          key={category.name}
          category={category.name}
          onLayout={onLayout(idx)}
          onPress={onTabPressHandler(idx)}
          selectedIndex={selectedIndex}
          index={idx}
        />
      ))}
    </Wrapper>
  );
};

const Wrapper = styled(Animated.ScrollView)`
  flex-direction: row;
  width: ${SCREEN_WIDTH};
  padding: 0 20px;
  background: ${COLORS.charcoal};
  z-index: 100;
  height: 52;
  position: absolute;
  z-index: 100;
`;

const Indicator = styled(Animated.View)`
  position: absolute;
  height: 2;
  background: ${COLORS.tabasco};
  bottom: 0;
`;
