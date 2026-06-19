import { WithPreloaderContext } from 'core/hocs';
import { useContext } from 'react';

export function usePreloader() {
  const hidePreloader = useContext(WithPreloaderContext);

  return { hidePreloader };
}
