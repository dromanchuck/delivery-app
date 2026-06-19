import { createContext, RefObject } from 'react';
import Animated from 'react-native-reanimated';

export interface IProvidersContext {
  showHeader: () => void;
  hideHeader: () => void;
  registerRef: (ref: RefObject<any>, animatedValue: Animated.Node<number>, name: string) => void;
}

export const Context = createContext<IProvidersContext | null>(null);
const { Provider: ProvidersScrollProvider, Consumer: ProvidersScrollConsumer } = Context;

export { ProvidersScrollProvider, ProvidersScrollConsumer };
