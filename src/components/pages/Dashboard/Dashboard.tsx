import React, { useCallback, useMemo } from 'react';
import styled from 'styled-components';
import Animated from 'react-native-reanimated';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

import { Avatar, TabLabel } from 'atoms';
import { ScreenHeader } from 'molecules';
import { TabBar } from 'organisms';
import { COLORS } from 'core/constants';
import { getProfile, selectIsGuest } from 'core/selectors';
import { WINDOW_WIDTH, WINDOW_HEIGHT } from 'services/PlatformService';

import { BackArrow } from './BackArrow';
import { useWidgetValues } from './useWidgetValues';
import { IWidget, Widget } from './Widget';
import { GuestWidget } from './GuestWidget';

interface IProps {
  navigation: any;
}

const Tab = createMaterialTopTabNavigator();
const initialLayout = { width: WINDOW_WIDTH, height: WINDOW_HEIGHT };
const items = new Array(4).fill(0).map((_, index) => index);

export const Dashboard = ({ navigation }: IProps) => {
  const { firstName, lastName, imageUrl } = useSelector(getProfile);
  const isGuest = useSelector(selectIsGuest);
  const { t } = useTranslation('dashboard');
  const widgetValues = useWidgetValues();

  const position = useMemo(() => new Animated.Value(0), []);

  const color = isGuest
    ? Animated.interpolateColors(position, {
        inputRange: [0, 1],
        outputColorRange: [COLORS.eggWhite, COLORS.eggWhite],
      })
    : Animated.interpolateColors(position, {
        inputRange: items,
        outputColorRange: [COLORS.charcoal, COLORS.eggWhite, COLORS.charcoal, COLORS.eggWhite],
      });

  const backgroundColor = isGuest
    ? COLORS.tabasco
    : Animated.interpolateColors(position, {
        inputRange: items,
        outputColorRange: [COLORS.saffron, COLORS.green, COLORS.peach, COLORS.tabasco],
      });

  const renderWidget = useCallback(
    ({ title, image, shareText, description, value, unit, color: textColor }: IWidget) => {
      return (
        <Tab.Screen
          key={title}
          name={title}
          component={Widget}
          options={{
            tabBarLabel: TabLabel(t(title), false, color),
          }}
          initialParams={{ image, title, shareText, description, value, unit, color: textColor }}
        />
      );
    },
    [t, color],
  );

  return (
    <Container style={{ backgroundColor }}>
      <ScreenHeader
        background={COLORS.transparent}
        onPress={navigation.goBack}
        text={isGuest ? t('My Dashboard') : `${firstName}'s ${t('Dashboard')}`}
        titleStyle={{ color }}
        transparent
        rightButton={
          !isGuest && (
            <AvatarBox>
              <Avatar imageUrl={imageUrl} firstName={firstName} lastName={lastName} size={36} />
            </AvatarBox>
          )
        }>
        <BackArrow color={color} />
      </ScreenHeader>
      {isGuest ? (
        <GuestWidget />
      ) : (
        <Tab.Navigator
          initialLayout={initialLayout}
          sceneContainerStyle={{ backgroundColor: 'transparent' }}
          position={position}
          tabBar={props => (
            <>
              <Animated.View>
                <TabBar
                  {...props}
                  indicatorColor={color}
                  activeTintColor={COLORS.eggWhite}
                  inactiveTintColor={COLORS.charcoalWithOpacity}
                />
              </Animated.View>
            </>
          )}>
          {widgetValues?.map(renderWidget)}
        </Tab.Navigator>
      )}
    </Container>
  );
};

const Container = styled(Animated.View)`
  background: ${COLORS.green};
  height: 100%;
`;

const AvatarBox = styled(View)`
  border-width: 2px;
  border-color: ${COLORS.eggWhite};
  border-radius: 20px;
`;
