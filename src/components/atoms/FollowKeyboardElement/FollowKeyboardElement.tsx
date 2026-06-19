import React, { memo } from 'react';
import { View, TextInput, StatusBar, StyleProp, ViewStyle } from 'react-native';

import { useStaticCallback, useKeyboardListener } from 'hooks';
import { isIOS } from 'services/PlatformService';
import { rootViewRef } from '../KeyboardRegulator';
import { useLayoutAnimationForOffset } from './hooks';

interface IProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  maxOffset?: number;
  additionalOffset?: number;
}

export const FollowKeyboardElement = memo(({ children, style, maxOffset, additionalOffset = 0 }: IProps) => {
  const { bottom, animate } = useLayoutAnimationForOffset();

  const onKeyboardShow = useStaticCallback(
    event => {
      if (TextInput.State.currentlyFocusedField()) {
        const {
          easing,
          duration = 1,
          endCoordinates: { screenY: keyboardY, height },
        } = event;

        rootViewRef.current?.measure((_x, _y, _width, rootViewHeight) => {
          animate(
            maxOffset ||
              (isIOS ? height : rootViewHeight + (StatusBar.currentHeight || 0) - keyboardY) + additionalOffset,
            duration,
            easing,
          );
        });
      }
    },
    [animate, maxOffset, additionalOffset],
  );

  const onKeyboardHide = useStaticCallback(
    event => {
      const { easing, duration = 1 } = event || {};
      animate(0, duration, easing);
    },
    [animate],
  );

  useKeyboardListener(onKeyboardShow, onKeyboardHide);

  return (
    <View
      pointerEvents="box-none"
      style={[
        style,
        {
          bottom,
        },
      ]}
      collapsable={false}>
      {children}
    </View>
  );
});
