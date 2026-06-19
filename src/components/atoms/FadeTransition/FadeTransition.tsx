import React, { memo, useEffect, useState, useRef, useLayoutEffect, useMemo, ReactNode } from 'react';
import { Transitioning, Transition, TransitioningView } from 'react-native-reanimated';

import { StyleProp, ViewStyle } from 'react-native';

interface IProps {
  children: ReactNode;
  type?: 'fade' | 'slide-bottom';
  duration?: number;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
}

export const FadeTransition = memo(({ children, duration, style, type = 'fade', onPress }: IProps) => {
  const transition = useMemo(() => <Transition.In durationMs={duration} type={type} />, [duration, type]);

  const [interactionIsOver, setInteractionIsOver] = useState(false);
  const ref = useRef<TransitioningView>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setInteractionIsOver(true);
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  useLayoutEffect(() => {
    if (ref.current) {
      ref.current.animateNextTransition();
    }
  }, [interactionIsOver]);
  return (
    <Transitioning.View transition={transition} ref={ref} style={style} onTouchEnd={onPress}>
      {interactionIsOver && children}
    </Transitioning.View>
  );
});
