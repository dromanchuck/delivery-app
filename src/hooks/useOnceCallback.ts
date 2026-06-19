import { useEffect, useState } from 'react';

export function useOnceCallback(callback: () => void, loading?: boolean) {
  const [isCalled, setIsCalled] = useState(false);

  useEffect(() => {
    setIsCalled(false);
  }, []);

  useEffect(() => {
    if (!loading) {
      setTimeout(() => {
        setIsCalled(false);
      }, 1000);
    }
  }, [loading]);

  return function debouncedCallback() {
    if (!isCalled) {
      setIsCalled(true);
      callback();
    }
  };
}
