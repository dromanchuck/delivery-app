import React, { memo } from 'react';
import { MaterialTopTabBar, MaterialTopTabBarProps } from '@react-navigation/material-top-tabs';
import { StyleSheet } from 'react-native';

import { COLORS } from 'core/constants';
import Animated from 'react-native-reanimated';

type IProps = MaterialTopTabBarProps & {
  indicatorColor?: string | Animated.Node<string | number>;
  activeTintColor?: string;
};

export const TabBar = memo((props: IProps) => {
  return (
    <MaterialTopTabBar
      {...props}
      activeTintColor={props.activeTintColor || COLORS.eggWhite}
      inactiveTintColor={props.inactiveTintColor || COLORS.charcoalLight}
      indicatorStyle={{ backgroundColor: props.indicatorColor || COLORS.tabasco }}
      scrollEnabled
      tabStyle={styles.tabStyle}
      style={styles.barStyle}
      contentContainerStyle={styles.contentContainerStyle}
      indicatorContainerStyle={{ marginLeft: 8 }}
    />
  );
});

const styles = StyleSheet.create({
  tabStyle: {
    justifyContent: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 0,
    width: 'auto',
    zIndex: 100,
    marginLeft: 16,
  },
  barStyle: {
    borderBottomWidth: 0,
    shadowColor: COLORS.eggWhite,
    elevation: 0,
    zIndex: 100,
    backgroundColor: 'transparent',
  },
  contentContainerStyle: { zIndex: 100, marginRight: 10 },
});
