import React, { memo, ReactNode } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { LoadingView } from '../LoadingView';

interface IProps {
  loading: boolean;
  children: ReactNode;
  indicatorColor?: string;
  style?: StyleProp<ViewStyle>;
  cover?: boolean;
}

export const SuspenseView = memo(({ loading, style, children, cover = false, indicatorColor }: IProps) => {
  if (loading && !cover) {
    return <LoadingView style={style} indicatorColor={indicatorColor} />;
  }

  return (
    <>
      {children}
      {cover && loading && <LoadingView style={style} />}
    </>
  );
});
