import React, { useCallback, useMemo, ComponentProps, useState, useEffect } from 'react';
import { ILabelError } from 'core/types';
import { FlatList, ActivityIndicator, View } from 'react-native';
import styled from 'styled-components';
import { useIsFocused } from '@react-navigation/native';
import { isIOS } from 'services/PlatformService';

interface IParams {
  onLoadingMore: () => void;
  error: ILabelError | null;
  currentPage: number;
  totalPages: number;
  horizontal?: boolean;
}

type IListPaginationProps = Pick<
  ComponentProps<typeof FlatList>,
  'onScrollBeginDrag' | 'onScrollEndDrag' | 'onEndReachedThreshold' | 'onEndReached'
>;

export function useListPagination({
  error,
  currentPage,
  totalPages,
  horizontal = false,
  onLoadingMore,
}: IParams): IListPaginationProps {
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const handleReachedEnd = useCallback(() => {
    if (!error && currentPage < totalPages && !isLoadingMore && totalPages !== 1) {
      setIsLoadingMore(true);
      onLoadingMore();
    }
  }, [currentPage, error, isLoadingMore, onLoadingMore, totalPages]);

  const handleListScrollDrags = useCallback(() => {
    if (error) {
      setIsLoadingMore(true);
      onLoadingMore();
    }
  }, [error, onLoadingMore]);

  const handleContentSizeChanged = useCallback(() => {
    setIsLoadingMore(false);
  }, [setIsLoadingMore]);

  const isFocused = useIsFocused();

  useEffect(() => {
    let mutex = false;

    if (currentPage === totalPages && isLoadingMore && !mutex && isFocused) {
      setIsLoadingMore(false);
    }
    return () => {
      mutex = true;
    };
  }, [currentPage, isLoadingMore, totalPages, isFocused]);

  return useMemo(
    () => ({
      onScrollBeginDrag: handleListScrollDrags,
      onScrollEndDrag: handleListScrollDrags,
      onEndReachedThreshold: isIOS ? -0.1 : 0.2,
      onEndReached: handleReachedEnd,
      ListFooterComponent:
        isLoadingMore && currentPage < totalPages ? (
          <ActivityContainer horizontal={horizontal}>
            <ActivityIndicator size="large" />
          </ActivityContainer>
        ) : null,
    }),
    [handleContentSizeChanged, handleListScrollDrags, handleReachedEnd, horizontal, isLoadingMore],
  );
}

const ActivityContainer = styled(View)<{ horizontal: boolean }>`
  flex: 1;
  justify-content: center;
  align-items: center;
  padding-top: 10;
  width: ${({ horizontal }) => (horizontal ? 50 : 'auto')};
  height: ${({ horizontal }) => (horizontal ? 'auto' : 50)};
`;
