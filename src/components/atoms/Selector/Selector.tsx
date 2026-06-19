import React from 'react';
import styled from 'styled-components';
import { Text, View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { widthPercentageToDP } from 'react-native-responsive-screen';

import { isIOS } from 'services/PlatformService';
import { EIconsNames, Icon } from 'atoms/Icon';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';

interface IProps {
  text: string;
  selected?: boolean;
  icon?: EIconsNames;
  isDisable?: boolean;
  width?: number;
  onPress: () => void;
}

export const Selector = ({ text, selected, icon, onPress, isDisable = false, width }: IProps) => {
  const onPressSelector = () => {
    if (!isDisable) {
      onPress();
    }
  };

  return (
    <SelectorContainer text={text} selected={selected} onPress={onPressSelector} activeOpacity={0.8} width={width}>
      <SelectorText isDisable={isDisable} selected={selected}>
        {text}
      </SelectorText>
      <SelectorIcon>{icon && <Icon name={icon} width={14} height={14} />}</SelectorIcon>
    </SelectorContainer>
  );
};

const SelectorContainer = styled(TouchableOpacity)`
  background-color: ${({ selected }: IProps) => (selected ? COLORS.tabasco : COLORS.divider)};
  min-width: ${widthPercentageToDP(20)};
  justify-content: center;
  align-items: flex-end;
  padding: 6px;
  flex-direction: row;
  ${({ width }) => (width ? `width: ${width};` : '')}
`;

const SelectorText = styled(Text)`
  color: ${({ selected, isDisable }: { selected?: boolean; isDisable: boolean }) =>
    isDisable ? COLORS.charcoal : selected ? COLORS.eggWhite : '#000'};
  font-size: 18px;
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  text-align: center;
`;

const SelectorIcon = styled(View)`
  padding-bottom: ${isIOS ? '2.5px' : '1px'};
`;
