import React, { memo, useCallback } from 'react';
import styled from 'styled-components';
import { BorderlessButton } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, View } from 'react-native';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/core';

import { isIOS } from 'services/PlatformService';
import { Icon, EIconsNames, TopBarLocationButton } from 'atoms';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';
import { selectFilters, selectLocations, selectProviderIsLoading } from 'core/selectors';
import { SCREENS } from 'navigation/constants';

export const Header = memo(() => {
  const insets = useSafeAreaInsets();
  const { selectedLocationFilter, mapAddress } = useSelector(selectLocations);
  const { filterCounter } = useSelector(selectFilters);
  const navigation = useNavigation();
  const isLoading = useSelector(selectProviderIsLoading);

  const navigateToSearchMap = useCallback(() => {
    if (!isLoading) {
      navigation.navigate(SCREENS.SearchMap);
    }
  }, [navigation, isLoading]);

  const navigateToFilter = useCallback(() => {
    navigation.navigate(SCREENS.Filter);
  }, [navigation]);

  return (
    <Background style={{ paddingTop: isIOS ? insets.top + 5 : insets.top + 15 }}>
      <TopBarLocationButton
        selectedLocationFilter={selectedLocationFilter}
        mapAddress={mapAddress}
        onLocationPress={navigateToSearchMap}
      />

      <IconFilter onPress={navigateToFilter} activeOpacity={0.8}>
        <Icon name={EIconsNames.filter} width={24} height={24} />
        {filterCounter ? (
          <Circle>
            <FilterCount>{filterCounter}</FilterCount>
          </Circle>
        ) : null}
      </IconFilter>
    </Background>
  );
});

const IconFilter = styled(BorderlessButton)`
  width: 55px;
  height: 40;
  align-items: center;
  justify-content: center;
`;

const Circle = styled(View)`
  background: ${COLORS.saffron};
  width: 16;
  height: 16;
  border-radius: 50;
  position: absolute;
  top: 0;
  right: 8;
  align-items: center;
  justify-content: center;
`;

const FilterCount = styled(Text)`
  font-size: 12px;
  font-family: ${getFontFamily('WorkSans', 700)};
  color: ${COLORS.charcoal};
`;

const Background = styled(View)`
  background: ${COLORS.tabasco};
  flex-direction: row;
  align-items: center;
  padding-top: 48;
  padding-bottom: 10;
  padding-left: 16;
  justify-content: space-between;
`;
