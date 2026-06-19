import React from 'react';
import { NativeStackNavigationOptions } from 'react-native-screens/lib/typescript/native-stack/types';
import { TouchableOpacity } from 'react-native-gesture-handler';

import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';
import { Icon, EIconsNames } from 'atoms';

export const appHeaderOptions = ({ navigation, route }): NativeStackNavigationOptions => ({
  headerBackTitleVisible: false,
  headerTintColor: COLORS.eggWhite,
  headerShown: true,
  headerStyle: {
    backgroundColor: COLORS.tabasco,
  },
  headerHideShadow: true,
  headerTitleStyle: {
    color: COLORS.eggWhite,
    fontSize: 18,
    fontFamily: getFontFamily('AlegreyaSans', 700),
  },
  headerTopInsetEnabled: false,
  headerLeft: () => {
    return (
      <TouchableOpacity onPress={navigation.goBack} activeOpacity={0.8}>
        <Icon name={EIconsNames.arrow} />
      </TouchableOpacity>
    );
  },
});
