import React, { useState, memo } from 'react';
import styled from 'styled-components';
import { StyleProp, ViewStyle } from 'react-native';
import { View, Text, TouchableOpacity as TouchableOpacityAndroid } from 'react-native';
import Animated, { EasingNode } from 'react-native-reanimated';
import { TouchableOpacity as TouchableOpacityIOS } from 'react-native-gesture-handler';

import { getFontFamily } from 'services/FontService';
import { isIOS } from 'services/PlatformService';
import { COLORS } from 'core/constants';

const TouchableOpacity = isIOS ? TouchableOpacityIOS : TouchableOpacityAndroid;

interface IProps {
  selectedIndex: number;
  buttons: [string, string];
  tabWidth: number;
  onChangeIndex: (index: number) => void;
  style?: StyleProp<ViewStyle>;
}

interface ITabs {
  tabWidth: number;
}

const BUTTON_HEIGHT = 50;

export const Tabs = memo(({ buttons, selectedIndex, onChangeIndex, tabWidth, style }: IProps) => {
  const [left] = useState(new Animated.Value(selectedIndex * tabWidth));

  const setIndexHandler = (idx: number) => () => {
    onChangeIndex(idx);
    animate(idx);
  };

  const animate = (currentIdx: number) => {
    Animated.timing(left, { toValue: tabWidth * currentIdx, duration: 300, easing: EasingNode.linear }).start();
  };

  return (
    <Wrapper style={style} tabWidth={tabWidth}>
      <Indicator style={{ left }} tabWidth={tabWidth} />
      {buttons.map((button: string, idx: number) => {
        const isActive = idx === selectedIndex;

        return (
          <Button style={{ width: tabWidth }} activeOpacity={0.9} onPress={setIndexHandler(idx)} key={button}>
            <ButtonText
              style={{ color: isActive ? COLORS.eggWhite : COLORS.charcoalLight, opacity: isActive ? 1 : 0.64 }}>
              {button}
            </ButtonText>
          </Button>
        );
      })}
    </Wrapper>
  );
});

const Wrapper = styled(View)`
  flex-direction: row;
  width: ${({ tabWidth }: ITabs) => 2 * tabWidth};
  height: ${BUTTON_HEIGHT};
  justify-content: space-between;
`;

const Indicator = styled(Animated.View)`
  width: ${({ tabWidth }: ITabs) => tabWidth};
  border-radius: 32px;
  background: ${COLORS.tabasco};
  line-height: 20px;
  height: 2px;
  z-index: 0;
  bottom: 0;
  position: absolute;
`;

const Button = styled(TouchableOpacity)`
  z-index: 10;
  align-items: center;
  justify-content: center;
  height: ${BUTTON_HEIGHT};
`;

const ButtonText = styled(Text)`
  text-transform: capitalize;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 18px;
  line-height: 20px;
  color: ${COLORS.eggWhite};
`;
