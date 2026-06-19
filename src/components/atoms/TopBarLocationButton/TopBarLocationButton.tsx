import React, { memo } from 'react';
import { Text } from 'react-native';
import styled from 'styled-components';
import { RectButton } from 'react-native-gesture-handler';

import { getFontFamily } from 'services/FontService';
import { Icon, EIconsNames } from 'atoms/Icon';
import { COLORS } from 'core/constants';
import { SCREEN_WIDTH } from 'services/PlatformService';

interface IProps {
  selectedLocationFilter: any;
  mapAddress?: string;
  onLocationPress: () => void;
}

export const TopBarLocationButton = memo(({ onLocationPress, selectedLocationFilter, mapAddress }: IProps) => {
  return (
    <>
      <LocationContainer
        style={{ width: SCREEN_WIDTH - 71 }}
        isFull={Boolean(!selectedLocationFilter)}
        onPress={onLocationPress}
        activeOpacity={0.8}
        underlayColor={COLORS.tabascoDark}>
        <Icon name={EIconsNames.myPosition} width={16} height={16} />
        <LocationText numberOfLines={1}>{mapAddress}</LocationText>
      </LocationContainer>
    </>
  );
});

const LocationContainer = styled(RectButton)<{ isFull: boolean }>`
  flex-direction: row;
  height: 36;
  align-items: center;
  width: ${SCREEN_WIDTH - 112};
  background: #aa2e0e;
  padding-left: 13;
  padding-right: 13;
`;

const LocationText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.eggWhite};
  margin-left: 13;
  padding-right: 20;
`;
