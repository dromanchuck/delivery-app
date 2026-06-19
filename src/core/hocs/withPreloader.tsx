import React, { useCallback, useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { COLORS } from 'core/constants';
import { SCREEN_WIDTH } from 'services/PlatformService';

export const WithPreloaderContext = React.createContext(() => {});

export function withPreloader<Props>(
  WrappedComponent: (props: Props) => JSX.Element,
  PreloaderComponent: () => JSX.Element,
) {
  return (preloadTime: number) => {
    return (props: Props) => {
      const [interactionOver, setInteractionOver] = useState(false);
      const opacity = useSharedValue(1);
      const translateX = useSharedValue(0);

      useEffect(() => {
        setTimeout(() => {
          setInteractionOver(true);
        }, preloadTime);
      }, []);

      const hidePreloader = useCallback(() => {
        opacity.value = 0;
      }, [opacity, translateX]);

      const style = useAnimatedStyle(() => {
        return {
          opacity: withTiming(opacity.value, { duration: 500 }, () => {
            translateX.value = -SCREEN_WIDTH * 2;
          }),
          transform: [{ translateX: translateX.value }],
        };
      }, [opacity, translateX]);

      return (
        <WithPreloaderContext.Provider value={hidePreloader}>
          {interactionOver ? <WrappedComponent {...props} /> : null}
          <Animated.View style={[{ ...StyleSheet.absoluteFillObject, backgroundColor: COLORS.eggWhite }, style]}>
            <PreloaderComponent />
          </Animated.View>
        </WithPreloaderContext.Provider>
      );
    };
  };
}
