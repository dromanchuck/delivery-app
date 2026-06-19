import React from 'react';
import { ListRenderItem } from 'react-native';

import { IProvider } from 'core';
import { ProviderCardContainer as ProviderCard } from './ProviderCardContainer';

export const renderItem = (): ListRenderItem<unknown> => ({ item }: { item: unknown; index: number }) => {
  const { id } = item as IProvider;

  return <ProviderCard id={id} />;
};
