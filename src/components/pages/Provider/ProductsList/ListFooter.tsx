import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Text } from 'react-native';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import Animated, { Easing } from 'react-native-reanimated';
import lodash from 'lodash';

import { EIconsNames, Icon } from 'atoms';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';
import { heightPercentageToDP } from 'react-native-responsive-screen';

const icons = [EIconsNames.plate, EIconsNames.iceCream, EIconsNames.dough];

const sizes = [
  { width: 184, height: 127 },
  { width: 280, height: 127 },
  { width: 278, height: 127 },
];

const texts = [
  'According to legends, this dough rolls since the creation of the Internet',
  'Oh, here is the popsicle from last summer',
  'This is plate licking delicious',
];

export const FOOTER_HEIGHT = heightPercentageToDP(30);

export const ListFooter = forwardRef((_, ref) => {
  const [icon, setIcon] = useState<EIconsNames | null>(null);
  const size = useRef({});
  const text = useRef('');
  const { t } = useTranslation('productsList');
  const [isVisible, setIsVisible] = useState(false);
  const opacity = new Animated.Value(0);

  const changeVisibility = lodash.throttle((value: boolean) => setIsVisible(value), 500);

  useImperativeHandle(ref, () => ({
    show: () => {
      setTimeout(() => changeVisibility(true), 100);
    },
    hide: () =>
      Animated.timing(opacity, { toValue: 0, duration: 100, easing: Easing.linear }).start(
        finished => finished && changeVisibility(false),
      ),
    isVisible,
  }));

  useEffect(() => {
    if (isVisible) {
      Animated.timing(opacity, { toValue: 1, duration: 100, easing: Easing.linear }).start();
    }
  }, [isVisible, opacity]);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * 3);
    size.current = sizes[randomIndex];
    text.current = texts[randomIndex];

    setIcon(icons[randomIndex]);
  }, [setIcon, size, text]);

  return isVisible ? (
    <Wrapper style={{ opacity }}>
      {icon ? <Icon name={icon} {...size?.current} /> : null}
      <Title>{t(text.current)}</Title>
    </Wrapper>
  ) : null;
});

const Wrapper = styled(Animated.View)`
  height: ${FOOTER_HEIGHT};
  width: 100%;
  align-items: center;
  justify-content: center;
  padding-left: 47;
  padding-right: 47;
`;

const Title = styled(Text)`
  font-size: 16px;
  line-height: 24px;
  margin-top: 26;
  text-align: center;
  color: ${COLORS.charcoalLight};
  font-family: ${getFontFamily('AlegreyaSans', 400)};
`;
