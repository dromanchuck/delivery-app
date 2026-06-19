import React, { useMemo, useCallback, useRef, useEffect } from 'react';
import Animated, { EasingNode, useValue } from 'react-native-reanimated';
import { ViewStyle, StyleSheet, BackHandler, Keyboard } from 'react-native';
import BottomSheetBehavior from 'reanimated-bottom-sheet';

import { SCREEN_HEIGHT } from 'services/PlatformService';

export function useBottomSheet(enableOnBackgroundPress: boolean = true) {
  const animatedValue = useValue(0);
  const translateY = useValue(SCREEN_HEIGHT);
  const ref = useRef<BottomSheetBehavior>(null);

  const needHide = useRef(false);

  const hide = useCallback(() => {
    Keyboard.dismiss();

    if (ref.current) {
      ref.current.snapTo(0);
    }
    needHide.current = true;
  }, []);

  const show = useCallback(() => {
    if (ref.current) {
      ref.current.snapTo(1);
    }
  }, []);

  useEffect(() => {
    const backPressHandler = () => {
      if (needHide.current && enableOnBackgroundPress) {
        hide();
        return true;
      }

      return false;
    };
    BackHandler.addEventListener('hardwareBackPress', backPressHandler);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', backPressHandler);
    };
  }, [hide, enableOnBackgroundPress]);

  Animated.useCode(
    () =>
      Animated.call([animatedValue], ([value]) => {
        if (value > 0.9) {
          if (needHide.current) {
            Animated.timing(translateY, {
              duration: 1,
              toValue: SCREEN_HEIGHT,
              easing: EasingNode.inOut(EasingNode.ease),
            }).start();

            needHide.current = false;
          }
        } else if (value > 0.1) {
          if (!needHide.current) {
            Animated.timing(translateY, {
              duration: 1,
              toValue: 0,
              easing: EasingNode.inOut(EasingNode.ease),
            }).start();

            needHide.current = true;
          }
        }
      }),
    [animatedValue, translateY],
  );

  const background = useMemo(
    () => (
      <Animated.View
        onStartShouldSetResponder={
          enableOnBackgroundPress
            ? () => {
                hide();
                return false;
              }
            : undefined
        }
        style={
          [
            styles.background,
            {
              opacity: Animated.interpolateNode(animatedValue, {
                inputRange: [0, 1],
                outputRange: [0.4, 0],
              }),
            },
            { transform: [{ translateY }] },
          ] as ViewStyle
        }
      />
    ),
    [hide, translateY, animatedValue, enableOnBackgroundPress],
  );

  return {
    background,
    show,
    hide,
    ref,
    callbackNode: animatedValue,
  };
}

const styles = StyleSheet.create({
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#241F21',
    zIndex: 100,
  },
});
