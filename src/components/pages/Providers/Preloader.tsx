import React, { useCallback } from 'react';
import styled from 'styled-components';
import { View, ScrollView, RefreshControl } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { Icon, EIconsNames } from 'atoms';
import { SCREEN_WIDTH } from 'services/PlatformService';
import { selectProvidersListRefreshing } from 'core/selectors';
import { initProviders } from 'core';
import { TabBarWrapper } from './ProvidersScreen';

const ratio = 344 / 1281;
const width = SCREEN_WIDTH - 32;
const height = width / ratio;

export const PreloaderComponent = () => {
  const isRefreshing = useSelector(selectProvidersListRefreshing);
  const dispatch = useDispatch();

  const onRefresh = useCallback(() => {
    dispatch(initProviders());
  }, [dispatch]);

  return (
    <>
      <TabBarWrapper />
      <Preloader
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}>
        <PreloaderBox>
          <Icon name={EIconsNames.preloaderProviders} height={height} width={width} />
        </PreloaderBox>
      </Preloader>
    </>
  );
};

const Preloader = styled(ScrollView)`
  padding-top: 16px;
  position: relative;
`;

const PreloaderBox = styled(View)`
  padding: 0 16px;
  align-items: flex-start;
  flex-direction: column;
  justify-content: flex-start;
`;
