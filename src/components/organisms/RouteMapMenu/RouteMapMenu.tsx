import React, { useRef, RefObject, useEffect } from 'react';
import styled from 'styled-components';

import { View, Text } from 'react-native';
import BottomSheet from 'reanimated-bottom-sheet';
import BottomSheetBehavior from 'reanimated-bottom-sheet';

import { widthPercentageToDP } from 'react-native-responsive-screen';
import { useTranslation } from 'react-i18next';

import { TouchableOpacity, Icon, EIconsNames, FadeTransition } from 'atoms';
import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

interface IProps {
  duration: number | null;
  routingType: RoutingType;
  showDirections: boolean;
  distance: number | null;
  summary: string;
  getDirections: () => void;
  changeRoutingType: (routingType: RoutingType) => void;
  onPressGo: () => void;
  name: string;
  address: string;
}

export enum RoutingType {
  driving = 'driving',
  walking = 'walking',
}

const getDurationArr = (duration: number | null): number[] => {
  if (duration) {
    const minutes = duration / 60;
    const hours = minutes / 60;
    const ceilHours = Math.floor(hours);
    const lastMinutes = Math.floor(minutes - ceilHours * 60);

    return [ceilHours, lastMinutes];
  }

  return [0, 0];
};

export const RouteMapMenu = ({
  getDirections,
  duration,
  showDirections,
  distance,
  summary,
  routingType,
  changeRoutingType,
  onPressGo,
  name,
  address,
}: IProps) => {
  const { t } = useTranslation('routeMapMenu');
  const ref: RefObject<BottomSheetBehavior> = useRef(null);

  const [hours, minutes] = getDurationArr(duration);
  const durationString = `${hours ? `${hours}h` : ''} ${minutes ? `${minutes}min` : ''}`;
  const distanceString = distance ? `${(distance / 1000).toFixed(1)} km` : '';

  useEffect(() => {
    if (showDirections) {
      ref.current?.snapTo(1);
    }

    if (!showDirections) {
      ref.current?.snapTo(0);
    }
  }, [showDirections]);

  const isDriving = routingType === RoutingType.driving;

  const changeRoutingTypeHandler = (routingType: RoutingType) => () => {
    changeRoutingType(routingType);
  };

  const renderContent = () => {
    return (
      <>
        <Wrapper>
          <Container>
            <Name>{name}</Name>
          </Container>
          {showDirections ? (
            <FadeTransition>
              <Container>
                <Address>
                  {t('From')} <MyLocation>{t('My Location')}</MyLocation>
                </Address>
              </Container>
              <Divider />
              <Container>
                <RouteInfo>
                  <LeftBlock>
                    <Time>{durationString}</Time>
                    <TextWrapper>
                      <DistanceWrapper>
                        <Distance>{distanceString}</Distance>
                      </DistanceWrapper>
                      <Summary>{summary}</Summary>
                    </TextWrapper>
                  </LeftBlock>
                  <GoButton activeOpacity={0.8} onPress={onPressGo}>
                    <GoButtonText>{t('Go')}</GoButtonText>
                  </GoButton>
                </RouteInfo>
              </Container>
              <Divider />
              <Container>
                <RoutingTypeWrapper>
                  <Tab activeOpacity={0.8} onPress={changeRoutingTypeHandler(RoutingType.driving)}>
                    <Icon name={isDriving ? EIconsNames.drivingRed : EIconsNames.drivingGrey} width={18} height={14} />
                    <TabText style={{ color: isDriving ? COLORS.eggWhite : COLORS.charcoalLight }}>
                      {t('Drive')}
                    </TabText>
                  </Tab>
                  <VerticalDivider />
                  <Tab activeOpacity={0.8} onPress={changeRoutingTypeHandler(RoutingType.walking)}>
                    <Icon
                      name={isDriving ? EIconsNames.walkingGrey : EIconsNames.walkingRed}
                      width={18}
                      height={14}
                      color={COLORS.charcoalLight}
                    />
                    <TabText style={{ color: isDriving ? COLORS.charcoalLight : COLORS.eggWhite }}>{t('Walk')}</TabText>
                  </Tab>
                </RoutingTypeWrapper>
              </Container>
            </FadeTransition>
          ) : (
            <FadeTransition>
              <Container>
                <Address>{address}</Address>
                <Button onPress={getDirections}>
                  <Drive>{t('drive')}</Drive>
                  <ButtonText>{t('Directions')}</ButtonText>
                  {minutes || hours ? <Duration>{durationString}</Duration> : <View style={{ width: 60 }} />}
                </Button>
              </Container>
            </FadeTransition>
          )}
        </Wrapper>
      </>
    );
  };

  return (
    <BottomSheet
      ref={ref}
      snapPoints={[210, 320]}
      initialSnap={0}
      renderContent={renderContent}
      borderRadius={12}
      enabledBottomInitialAnimation={true}
      enabledContentGestureInteraction={false}
    />
  );
};

const Wrapper = styled(View)`
  background: ${COLORS.charcoal};
  height: 100%;
  width: 100%;
  margin-top: 70;
  position: relative;
`;

const Name = styled(Text)`
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  font-size: 18px;
  line-height: 20px;
  margin-top: 10;
  margin-bottom: 4;
`;

const Address = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 16px;
  line-height: 16px;
  color: ${COLORS.charcoalLight};
  margin-bottom: 10;
`;

const Container = styled(View)`
  width: ${widthPercentageToDP(91.5)};
  margin: 0 auto;
`;

const Button = styled(TouchableOpacity)`
  height: 44;
  background: ${COLORS.tabasco};
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding-right: 16;
  padding-left: 16;
`;

const ButtonText = styled(Text)`
  color: ${COLORS.eggWhite};
  font-size: 16px;
  line-height: 24px;
  font-family: ${getFontFamily('WorkSans', 700)};
`;

const Duration = styled(Text)`
  font-size: 16px;
  line-height: 16px;
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('AlegreyaSans', 500)};
`;

const Drive = styled(Duration)`
  text-transform: capitalize;
`;

const MyLocation = styled(Address)`
  color: ${COLORS.tabasco};
`;

const Divider = styled(View)`
  background: ${COLORS.charcoalMedium};
  height: 1;
  width: 100%;
`;

const Time = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  font-size: 16px;
  line-height: 20px;
  color: ${COLORS.eggWhite};
`;

const RouteInfo = styled(View)`
  padding: 10px 0;
  flex-direction: row;
  justify-content: space-between;
  width: 100%;
`;

const LeftBlock = styled(View)``;

const TextWrapper = styled(View)`
  flex-direction: row;
  align-items: center;
  margin-top: 8;
`;

const Distance = styled(Text)`
  font-family: ${getFontFamily('WorkSans', 700)};
  font-size: 12px;
  line-height: 16px;
  color: ${COLORS.eggWhite};
`;

const Summary = styled(Distance)`
  font-family: ${getFontFamily('Alegreya')};
  font-size: 16px;
  line-height: 24px;
`;

const GoButton = styled(TouchableOpacity)`
  width: 97;
  height: 47;
  background: ${COLORS.tabasco};
  align-items: center;
  justify-content: center;
  align-self: center;
`;

const GoButtonText = styled(Text)`
  text-transform: uppercase;
  letter-spacing: -0.4px;
  font-size: 16px;
  font-family: ${getFontFamily('text')};
  color: #fff;
`;

const DistanceWrapper = styled(View)`
  padding: 5px 10px;
  background: ${COLORS.green};
  margin-right: 10;
`;

const RoutingTypeWrapper = styled(View)`
  width: 100%;
  flex-direction: row;
  align-items: center;
  padding: 20px 0;
  justify-content: space-around;
`;

const Tab = styled(TouchableOpacity)`
  padding: 0 10px;
  align-items: center;
  justify-content: center;
  height: 36;
  flex-direction: row;
`;

const TabText = styled(Text)`
  margin-left: 10;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 16px;
  line-height: 16px;
  color: ${COLORS.charcoalLight};
`;

const VerticalDivider = styled(View)`
  width: 1;
  height: 32;
  align-self: center;
`;
