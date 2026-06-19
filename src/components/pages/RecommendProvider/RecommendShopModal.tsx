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

export const RecommendShopModal = ({ navigation, route }: IProps) => {
  const { t } = useTranslation('recommendProvider');
  const [animatedValue] = useState(new Animated.Value(0));

  const type = route?.params?.type;

  const notifications: IModalNotification = {
    SEND: {
      text: t('Great, your link has been sent!'),
      image: EIconsNames.shareModal,
      width: 237,
      height: 228,
    },
    LIMIT_XCEEDED: {
      text: t('Recommendation limit reached! Please come back tomorrow'),
      image: EIconsNames.recommendationLimit,
      width: 237,
      height: 228,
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
        onClose={navigation.goBack}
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
