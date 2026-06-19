import React, { useCallback } from 'react';
import styled from 'styled-components';

import { View, Text } from 'react-native';
import FastImage from 'react-native-fast-image';
import { StackNavigationProp } from '@react-navigation/stack';
import { TouchableOpacity } from 'react-native-gesture-handler';

import { getFontFamily } from 'services/FontService';
import { WINDOW_WIDTH } from 'services/PlatformService';
import { Icon, EIconsNames, StatusProviderContainer } from 'atoms';
import { IWorkingHour } from 'core';
import { CurrencyType, IInfoStopAcceptingOrders, IRating, IWorkingHoursCurrentInfo } from 'core/types';
import { logo } from 'assets/img';
import { widthPercentageToDP } from 'react-native-responsive-screen';
import { getProviderLocations, monthsWords } from 'helpers';
import { useTranslation } from 'react-i18next';
import { getDisplayedPrice } from 'core/helpers';
import moment from 'moment';
import { TagsModes, Tags } from '../Tags/Tags';
import { selectUserLocation } from 'core/selectors';
import { useSelector } from 'react-redux';
import { getDistance } from 'helpers/getProviderLocation';

interface IMenuProviderCard {
  lastRow: boolean;
  singleRow: boolean;
  firstRow: boolean;
}

interface IProps extends IMenuProviderCard {
  navigation: StackNavigationProp<{
    Provider: {
      backgroundImage: string;
      id: number;
      workingHours: IWorkingHour[];
      address: string;
      name: string;
      score: number;
      scoreCounter: number;
      likes: number;
      preparationTime: string;
      workingHoursCurrentInfo: IWorkingHoursCurrentInfo;
      favorite: boolean;
      locationName: string;
      rating: IRating;
    };
  }>;
  id: number;
  name: string;
  rating: IRating;
  address: string;
  likes: number;
  price: number;
  backgroundImage: string;
  locationName: string;
  preparationTime: string;
  workingHours: IWorkingHour[];
  workingHoursCurrentInfo: IWorkingHoursCurrentInfo;
  showUserRating?: boolean;
  userRating: number;
  isFavorite: boolean;
  providerIconUrl: string;
  infoStopAcceptingOrders: IInfoStopAcceptingOrders;
  time_zone: string;
  isOfflineTerminal: boolean;
  isRating?: boolean;
}

export const MenuProviderCard = ({
  navigation,
  id,
  name,
  rating,
  likes,
  workingHoursCurrentInfo,
  address,
  preparationTime,
  showUserRating = false,
  userRating,
  favorite,
  infoStopAcceptingOrders,
  providerIconUrl,
  time_zone,
  isOfflineTerminal,
  working_hours,
  onPress,
  order_items,
  provider_icon_url,
  provider_id,
  provider_name,
  pickup_number,
  currency_code,
  total_amount,
  status,
  pickup_time,
  provider_time_zone,
  coordinates,
  city,
  distance,
}: IProps) => {
  const userCoordinates = useSelector(selectUserLocation);

  const providerDistance = distance
    ? getDistance(distance)
    : userCoordinates && userCoordinates?.latitude !== 0 && userCoordinates?.longitude !== 0 && coordinates
    ? getProviderLocations(
        [userCoordinates.latitude, userCoordinates.longitude],
        [coordinates.coordinates[1], coordinates.coordinates[0]],
        'kilometers',
      )
    : null;

  if (preparationTime && !pickup_time) {
    return (
      <MenuProviderCardContainer activeOpacity={0.8} onPress={onPress}>
        <Wrapper>
          <Main>
            <LogoBox>
              <MenuProviderCardImage source={providerIconUrl ? { uri: providerIconUrl } : logo} />
              {showUserRating && (
                <UserRatingContainer>
                  <Star name={EIconsNames.starWhite} width={12} height={11} />
                  <UserRating>{userRating}</UserRating>
                </UserRatingContainer>
              )}
              {!showUserRating && favorite && (
                <UserFavoriteContainer>
                  <Star name={EIconsNames.heartWhite} width={12} height={11} />
                </UserFavoriteContainer>
              )}
            </LogoBox>

            <MenuProviderCardInfo>
              <BodyRow>
                <Location>{address}</Location>
                <Dot />
                <Location>{city}</Location>
              </BodyRow>
              <HeaderRow>
                <ProviderName>{name}</ProviderName>
              </HeaderRow>

              {working_hours && (
                <StatusProviderContainer
                  workingHoursCurrentInfo={workingHoursCurrentInfo}
                  time_zone={time_zone}
                  isOfflineTerminal={isOfflineTerminal}
                  infoStopAcceptingOrders={infoStopAcceptingOrders}
                  workingHours={working_hours}
                />
              )}
            </MenuProviderCardInfo>
            {onPress && (
              <ArrowBox>
                <RightChevron>
                  <Icon name={EIconsNames.rightArrowBlack} width={8} height={14} />
                </RightChevron>
              </ArrowBox>
            )}
          </Main>
          <Tags
            score={rating.score}
            scoreCounter={rating.score_counter}
            likes={likes}
            preparationTime={preparationTime}
            mode={TagsModes.big}
            distance={providerDistance}
          />
        </Wrapper>
      </MenuProviderCardContainer>
    );
  }

  const { t } = useTranslation('common');

  const date = moment(pickup_time).tz(provider_time_zone);
  const day = date?.date();
  const month = t(monthsWords[date?.month()]).substr(0, 3);

  const onPressRateOrder = useCallback(
    () =>
      navigation.navigate('RateOrder', {
        orderID: id,
        orderProducts: order_items,
        providerID: provider_id,
        providerLogo: provider_icon_url,
        providerName: name,
        status,
      }),
    [id, order_items, provider_id, provider_icon_url, provider_name, status, navigation],
  );

  return (
    <MenuProviderCardContainer activeOpacity={0.8} onPress={onPressRateOrder}>
      <Wrapper>
        <Main>
          <LogoBox>
            <MenuProviderCardImage source={providerIconUrl ? { uri: providerIconUrl } : logo} />
          </LogoBox>

          <MenuProviderCardInfo>
            <BodyRow>
              <Location>{address}</Location>
              <Dot />
              <Location>{city}</Location>
            </BodyRow>
            <HeaderRow>
              <ProviderName>{name}</ProviderName>
            </HeaderRow>
            {working_hours && (
              <StatusProviderContainer
                workingHoursCurrentInfo={workingHoursCurrentInfo}
                time_zone={time_zone}
                isOfflineTerminal={isOfflineTerminal}
                infoStopAcceptingOrders={infoStopAcceptingOrders}
                workingHours={working_hours}
              />
            )}
            {!preparationTime && pickup_number && (
              <OrderInfo>
                <OrderInfoText>{`#${pickup_number}`}</OrderInfoText>
                <Dot />
                <OrderInfoText>{`${getDisplayedPrice(currency_code, Number(total_amount))}${
                  CurrencyType[currency_code]
                }`}</OrderInfoText>
                <Dot />
                <OrderInfoText>{`${month} ${day}, ${date.format('HH:mm')}`}</OrderInfoText>
              </OrderInfo>
            )}
          </MenuProviderCardInfo>
          {onPress && (
            <ArrowBox>
              <RightChevron>
                <Icon name={EIconsNames.rightArrowBlack} width={8} height={14} />
              </RightChevron>
            </ArrowBox>
          )}
        </Main>

        <FooterRow>
          <RateProduct onPress={onPressRateOrder}>
            <RateText>{t('Rate Now')}</RateText>
          </RateProduct>
        </FooterRow>
      </Wrapper>
    </MenuProviderCardContainer>
  );
};

const Wrapper = styled(View)`
  width: 100%;
`;

const MenuProviderCardContainer = styled(TouchableOpacity)<IMenuProviderCard>`
  flex-direction: row;
  width: ${WINDOW_WIDTH - 32};
  padding: 16px 0;
  background-color: #fff;
  margin-bottom: 24px;
  border-radius: 12px;
`;

const MenuProviderCardImage = styled(FastImage)`
  width: 56px;
  height: 56px;
  border-radius: 28px;
`;

const MenuProviderCardInfo = styled(View)`
  margin-left: 16px;
  width: ${WINDOW_WIDTH - 160};
`;

const ProviderName = styled(Text)`
  font-family: ${getFontFamily('text', 'regular')};
  font-size: 14px;
  line-height: 14px;
  letter-spacing: -0.28px;
  color: #07010f;
  width: ${widthPercentageToDP(56)};
`;

const UserRating = styled(Text)`
  font-family: ${getFontFamily('text', 'regular')};
  font-weight: 600;
  font-size: 12px;
  margin-left: 4px;
  color: #ffffff;
`;

const Location = styled(Text)`
  font-family: ${getFontFamily('text', 'regular')};
  font-size: 12px;
  line-height: 20px;
  letter-spacing: -0.24px;
  color: rgba(134, 134, 134, 0.64);
`;

const Dot = styled(View)`
  width: 4px;
  height: 4px;
  background-color: rgba(134, 134, 134, 0.5);
  margin: 0 8px;
  border-radius: 4px;
`;

const HeaderRow = styled(View)`
  flex-direction: row;
  align-items: center;
  width: 100%;
`;

const BodyRow = styled(View)`
  margin: 4px 0;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
`;

const FooterRow = styled(View)`
  flex-direction: row;
  justify-content: center;
  width: 100%;
  margin-top: 16px;
  padding: 16px 16px 0;
  border-top-width: 1px;
  border-color: #f4f4f4;
`;

const UserRatingContainer = styled(View)`
  flex-direction: row;
  position: absolute;
  right: 5;
  bottom: -6;
  align-items: center;
  background: #fdb12e;
  border: 2px solid #ffffff;
  border-radius: 32px;
  padding: 4px 8px;
  height: 24px;
`;

const Star = styled(Icon)``;

const LogoBox = styled(View)`
  position: relative;
`;

const Main = styled(View)`
  flex-direction: row;
  padding: 16px 16px 0;
`;

const ArrowBox = styled(View)`
  align-self: center;
`;

const RightChevron = styled(View)`
  padding: 8px;
  flex-direction: row;
  justify-content: flex-end;
`;

const RateProduct = styled(TouchableOpacity)`
  background-color: #fff;
  align-items: center;
  border-radius: 12px;
  width: 100%;
`;

const RateText = styled(Text)`
  font-family: ${getFontFamily('text', 'semibold')};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  color: #fdb12e;
`;

const OrderInfo = styled(View)`
  flex-direction: row;
  align-items: center;
  padding-top: 12px;
`;

const OrderInfoText = styled(Text)`
  font-weight: 500;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.24px;
  color: #07010f;
  opacity: 0.74;
`;

const UserFavoriteContainer = styled(View)`
  flex-direction: row;
  position: absolute;
  right: 17;
  bottom: -3;
  align-items: center;
  width: 20px;
  height: 20px;

  background: #fdb12e;
  border: 2px solid #ffffff;
  border-radius: 32px;
  justify-content: center;
`;
