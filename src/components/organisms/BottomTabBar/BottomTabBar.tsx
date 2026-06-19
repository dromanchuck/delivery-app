import { BottomTabBarOptions, BottomTabBarProps } from '@react-navigation/bottom-tabs';
import React, { useCallback } from 'react';
import { View } from 'react-native';
import styled from 'styled-components';
import { useSelector } from 'react-redux';

import { Icon, EIconsNames, RectButton } from 'atoms';
import { COLORS } from 'core/constants';
import { SCREENS } from 'navigation';
import { isIOS, SCREEN_WIDTH } from 'services/PlatformService';
import { selectIsGuest, selectLastOrder, selectIsOnlyOneActiveOrder } from 'core/selectors';
import { PreparationStatuses } from 'core/types';

const statusColors = {
  [PreparationStatuses.NEW]: COLORS.tabasco,
  [PreparationStatuses.ACCEPTED]: COLORS.peach,
  [PreparationStatuses.PREPARING]: COLORS.saffron,
  [PreparationStatuses.FINISHED]: COLORS.green,
  [PreparationStatuses.IN_DELIVERY]: COLORS.green,
};

export const BottomTabBar = ({ state: { index }, navigation }: BottomTabBarProps<BottomTabBarOptions>) => {
  const lastOrder = useSelector(selectLastOrder);
  const isGuest = useSelector(selectIsGuest);
  const isOnlyOneActiveOrder = useSelector(selectIsOnlyOneActiveOrder);

  const onPressShopList = useCallback(() => {
    navigation.jumpTo(SCREENS.Providers);
  }, [navigation]);

  const onPressSearch = useCallback(() => {
    navigation.jumpTo(SCREENS.SearchProviders);
  }, [navigation]);

  const onPressOrder = useCallback(() => {
    if (isGuest) {
      navigation.navigate(SCREENS.Welcome);

      return;
    }

    if (lastOrder && isOnlyOneActiveOrder) {
      navigation.navigate(SCREENS.OrderStatus, { ...lastOrder, isClose: true });

      return;
    }

    navigation.jumpTo(SCREENS.OrderHistoryTab, { fromTabbar: true });
  }, [navigation, lastOrder, isGuest, isOnlyOneActiveOrder]);

  const onPressVessels = useCallback(() => {
    navigation.navigate(SCREENS.Vessels, { isClose: true });
  }, [navigation]);

  const onPressAccount = useCallback(() => {
    navigation.jumpTo(SCREENS.Account);
  }, [navigation]);

  return (
    <Container>
      <TouchWrapper onPress={onPressShopList} activeOpacity={0.8}>
        <Icon name={EIconsNames.tabShopList} fill={index === 0 ? COLORS.tabasco : COLORS.charcoalLight} />
      </TouchWrapper>
      <TouchWrapper onPress={onPressSearch} activeOpacity={0.8}>
        <Icon name={EIconsNames.tabSearch} fill={index === 1 ? COLORS.tabasco : COLORS.charcoalLight} />
      </TouchWrapper>
      <TouchWrapper onPress={onPressOrder} activeOpacity={0.8}>
        <Icon name={EIconsNames.tabOrder} fill={index === 2 ? COLORS.tabasco : COLORS.charcoalLight} />
        {lastOrder && statusColors[lastOrder.status] ? (
          <Circle>
            <InnerCircle style={{ backgroundColor: statusColors[lastOrder.status] }} />
          </Circle>
        ) : null}
      </TouchWrapper>
      <TouchWrapper onPress={onPressVessels} activeOpacity={0.8}>
        <Icon name={EIconsNames.tabVessels} fill={COLORS.charcoalLight} />
      </TouchWrapper>
      <TouchWrapper onPress={onPressAccount} activeOpacity={0.8}>
        <Icon name={EIconsNames.tabAccount} fill={index === 3 ? COLORS.tabasco : COLORS.charcoalLight} />
      </TouchWrapper>
    </Container>
  );
};

const Container = styled(View)`
  height: ${isIOS ? 88 : 60};
  width: 100%;
  background: ${COLORS.charcoal};
  flex-direction: row;
  border-top-width: 1;
  border-top-color: ${COLORS.charcoalMedium};
`;

const TouchWrapper = styled(RectButton)`
  width: ${SCREEN_WIDTH / 5};
  align-items: center;
  padding-top: 16;
`;

const Circle = styled(View)`
  width: 10;
  height: 10;
  background: ${COLORS.charcoal};
  border-radius: 100;
  position: absolute;
  top: 16;
  right: 29;
  align-items: center;
  justify-content: center;
`;

const InnerCircle = styled(View)`
  width: 6;
  height: 6;
  background: ${COLORS.saffron};
  border-radius: 100;
`;
