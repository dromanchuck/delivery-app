import { useCallback, useRef } from 'react';

export function useRemotePromise(): [() => Promise<unknown>, (...args: any[]) => void, (...args: any[]) => void] {
  const resolveRef = useRef<((...args: any[]) => void) | null>(null);
  const rejectRef = useRef<((...args: any[]) => void) | null>(null);

  const RemotePromise = useCallback(() => {
    return new Promise((res, rej) => {
      resolveRef.current = res;
      rejectRef.current = rej;
    });
  }, []);

  const resolve = useCallback((...args) => {
    resolveRef.current?.(...args);
  }, []);

  const reject = useCallback((...args) => {
    rejectRef.current?.(...args);
  }, []);

  return [RemotePromise, resolve, reject];
}
