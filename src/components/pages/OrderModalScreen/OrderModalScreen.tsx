import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { TouchableOpacity } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTranslation } from 'react-i18next';
import Animated, { EasingNode } from 'react-native-reanimated';

import { PopUp } from 'molecules';
import { EIconsNames, Background } from 'atoms';
import { INotification } from 'core/types';

interface IProps {
  navigation: StackNavigationProp<{}>;
  route: { params: INotification };
}

interface IModalNotification {
  [key: string]: { text: string; image: EIconsNames; width: number; height: number };
}

export const OrderModalScreen = ({ navigation, route }: IProps) => {
  const { t } = useTranslation('orderPushStatus');
  const [animatedValue] = useState(new Animated.Value(0));

  const type = route?.params?.type;

  const notifications: IModalNotification = {
    ORDER_DECLINED: {
      text: 'ORDER_DECLINED',
      image: EIconsNames.declinedMeal,
      width: 221,
      height: 193,
    },
    ORDER_PICKED_UP: {
      text: 'ORDER_PICKED_UP',
      image: EIconsNames.successMeal,
      width: 246,
      height: 170,
    },
    ORDER_ABANDONED: {
      text: 'ORDER_ABANDONED',
      image: EIconsNames.cancelMeal,
      width: 246,
      height: 170,
    },
  };

  const onPress = () => {
    navigation.goBack();
  };

  const animate = (value: number) => {
    Animated.timing(animatedValue, { toValue: value, duration: 400, easing: EasingNode.ease }).start();
  };

  useEffect(() => {
    requestAnimationFrame(() => animate(0));
    animate(0);
    return () => {
      animate(1);
    };
  }, []);

  return (
    <PopUpContainer onPress={onPress}>
      <Background isVisible={true} animatedValue={new Animated.Value(0)} onPress={onPress} />
      <PopUp
        image={notifications[type].image}
        imageWidth={notifications[type].width}
        imageHeight={notifications[type].height}
        text={t(notifications[type].text)}
        onClose={onPress}
        onPressPopUp={onPress}
      />
    </PopUpContainer>
  );
};

const PopUpContainer = styled(TouchableOpacity)`
  flex: 1;
  justify-content: center;
  align-items: center;
`;
