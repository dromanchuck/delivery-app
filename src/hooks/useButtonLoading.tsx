import { useEffect, useState } from 'react';
import { useIsFocused } from '@react-navigation/native';

export const useButtonLoading = () => {
  const [isLoading, setIsLoading] = useState(false);
  const isFocused = useIsFocused();

  useEffect(() => {
    if (!isFocused) {
      setIsLoading(false);
    }
  }, [setIsLoading, isFocused]);

  return {
    isLoading,
    showButtonLoading: () => setIsLoading(true),
    hideButtonLoading: () => setIsLoading(false),
  };
};
