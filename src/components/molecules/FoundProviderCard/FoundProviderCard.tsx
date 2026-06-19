import React, { memo } from 'react';
import styled from 'styled-components';
import { View, Text } from 'react-native';
import ImageComponent from 'react-native-fast-image';
import { useNavigation } from '@react-navigation/core';

import { getFontFamily } from 'services/FontService';

import { ISearchProvider } from 'core';
import { StatusProviderContainer as StatusProvider, RectButton } from 'atoms';
import { IRate } from 'core/helpers';
import { logo } from 'assets/img';
import { COLORS } from 'core/constants';

import { ColorModes, Tags } from '../Tags';

interface IProps {
  provider: ISearchProvider;
}

export const FoundProviderCard = memo(({ provider }: IProps) => {
  const {
    name,
    likes,
    rating = { score: 0, score_counter: 0 },
    preparationTime,
    workingHoursCurrentInfo,
    time_zone,
    isOfflineTerminal,
    infoStopAcceptingOrders,
    providerIconUrl,
    working_hours,
    providerDistance,
  } = provider;

  const { score, score_counter }: IRate = rating;
  const navigation = useNavigation();

  const onPressHandler = () => {
    requestAnimationFrame(() => navigation.navigate('Provider', provider));
  };

  return (
    <Container>
      <Btn onPress={onPressHandler} activeOpacity={0.8}>
        <ImgContainer>
          <Image source={providerIconUrl ? { uri: providerIconUrl } : logo} />
        </ImgContainer>
        <View>
          <TitleProvider>{name}</TitleProvider>
          <StatusWrapper>
            <StatusProvider
              workingHoursCurrentInfo={workingHoursCurrentInfo}
              time_zone={time_zone}
              isOfflineTerminal={isOfflineTerminal}
              infoStopAcceptingOrders={infoStopAcceptingOrders}
              workingHours={working_hours}
              color={COLORS.charcoal}
            />
          </StatusWrapper>
          <Tags
            score={score}
            scoreCounter={score_counter}
            likes={likes}
            preparationTime={preparationTime}
            distance={providerDistance}
            colorMode={ColorModes.dark}
            isFavorite={provider?.favorite}
          />
        </View>
      </Btn>
    </Container>
  );
});

const Container = styled(View)`
  padding: 22px 16px 5px;
  width: 100%;
`;

const ImgContainer = styled(View)`
  padding-right: 15px;
`;

const Image = styled(ImageComponent)`
  width: 56px;
  height: 56px;
  border-radius: 28px;
`;

const TitleProvider = styled(Text)`
  font-weight: bold;
  font-size: 16px;
  line-height: 24px;
  font-family: ${getFontFamily('WorkSans')};
  color: ${COLORS.charcoal};
  width: 250;
  margin-bottom: 7px;
`;

const Btn = styled(RectButton)`
  flex-direction: row;
  justify-content: flex-start;
`;

const StatusWrapper = styled(View)`
  margin-bottom: 6px;
`;
