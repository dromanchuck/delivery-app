import Animated, { add, not, stopClock } from 'react-native-reanimated';

const { cond, block, set, Clock, startClock, timing, neq, useValue } = Animated;

export const withTransition = (value: Animated.Node<number>, timingConfig = {}) => {
  const init = useValue(0);
  const clock = new Clock();

  const state = {
    finished: useValue(0),
    frameTime: useValue(0),
    position: useValue(0),
    time: useValue(0),
  };

  const toValue = useValue(0);

  const config = {
    toValue,
    duration: 300,
    easing: (v: Animated.Adaptable<number>) => add(v, 0),
    ...timingConfig,
  };
  return block([
    cond(not(init), [set(init, 1), set(state.position, value)]),
    cond(neq(config.toValue, value), [
      set(state.frameTime, 0),
      set(state.time, 0),
      set(state.finished, 0),
      set(config.toValue, value),
      startClock(clock),
    ]),
    timing(clock, state, config),
    cond(state.finished, stopClock(clock)),
    state.position,
  ]);
};
