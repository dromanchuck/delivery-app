import { useState } from 'react';
import { LayoutAnimation } from 'react-native';
import { useStaticCallback } from 'hooks';

export function useLayoutAnimationForOffset() {
  const [bottom, setBottom] = useState(0);

  const animate = useStaticCallback((toValue, duration, easing) => {
    setBottom((prevValue) => {
      if (prevValue !== toValue) {
        if (duration && easing) {
          LayoutAnimation.configureNext({
            duration: duration > 10 ? duration : 10,
            update: {
              duration: duration > 10 ? duration : 10,
              type: LayoutAnimation.Types[easing] || 'keyboard',
            },
          });
        }
      }
      return toValue;
    });
  }, []);

  return { animate, bottom };
}
