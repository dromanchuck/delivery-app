import React, { useCallback, useEffect, useState } from 'react';
import { StackNavigationProp } from '@react-navigation/stack';
import { useDispatch, useSelector } from 'react-redux';
import { InteractionManager, StatusBar } from 'react-native';
import { mergeRight } from 'ramda';

import { getProductsRequest, addToProviderFavorites as addToFavorites, IProvider, IOrder } from 'core';

import { selectCurrentProvider } from 'selectors';
import { usePreloader } from 'hooks';

import { Provider } from './Provider';

import { StopAcceptingOrderModal } from './StopAcceptingOrderModal';
import { setLoadingProvidersAfterLink } from 'core/reducers/ProvidersReducer';

import { withPreloader } from 'core/hocs';
import { ScreenPreloader } from './ScreenPreloader';
import { BottomCartIndicator } from 'organisms';

interface IProps {
  navigation: StackNavigationProp<{
    SearchProductsScreen: { providerId: number; providerName: string };
    OrderStatus: { order: IOrder };
  }>;
  route: { params?: object };
}

const ProviderScreen = ({ route: { params }, navigation }: IProps) => {
  const { id, name, infoStopAcceptingOrders, loadProvidersAfterLink } = params as IProvider;
  const dispatch = useDispatch();
  const currentProvider = useSelector(selectCurrentProvider);

  const provider = currentProvider?.id === id ? mergeRight(params || {}, currentProvider || {}) : params;

  const ordersStopped = infoStopAcceptingOrders?.ordersStopped;
  const [isShowStopAcceptingOrders, setIsShowStopAcceptingOrders] = useState(false);

  const { hidePreloader } = usePreloader();

  useEffect(() => {
    hidePreloader();
  }, [hidePreloader]);

  useEffect(() => {
    if (ordersStopped) {
      setIsShowStopAcceptingOrders(true);
    }
  }, [ordersStopped, setIsShowStopAcceptingOrders]);

  const onCloseShowStopAcceptingOrders = useCallback(() => {
    setIsShowStopAcceptingOrders(false);
  }, [setIsShowStopAcceptingOrders]);

  useEffect(() => {
    InteractionManager.runAfterInteractions(() => {
      if (currentProvider?.id !== id) {
        return requestAnimationFrame(() => dispatch(getProductsRequest(id)));
      }
    });
  }, [dispatch, loadProvidersAfterLink, id, currentProvider?.id]);

  const goBackHandler = useCallback(() => {
    if (loadProvidersAfterLink) {
      dispatch(setLoadingProvidersAfterLink());
    }

    navigation.goBack();
  }, [dispatch, loadProvidersAfterLink, navigation]);

  const addToFavoritesHandler = useCallback(
    favorite =>
      requestAnimationFrame(() => {
        dispatch(addToFavorites({ id, favorite }));
      }),
    [dispatch, id],
  );

  const onSearch = useCallback(() => {
    navigation.navigate('SearchProductsScreen', { providerId: id, providerName: name });
  }, [id, name, navigation]);

  const differentProvider = currentProvider?.id !== id;

  return (
    <>
      <StatusBar barStyle="light-content" />
      <Provider
        goBackHandler={goBackHandler}
        addToFavoritesHandler={addToFavoritesHandler}
        onSearch={onSearch}
        differentProvider={differentProvider}
        {...(provider as IProvider)}
      />
      <BottomCartIndicator height={-50} />
      <StopAcceptingOrderModal isVisible={isShowStopAcceptingOrders} onClose={onCloseShowStopAcceptingOrders} />
    </>
  );
};

export default withPreloader(ProviderScreen, ScreenPreloader)(10);
