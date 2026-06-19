import React, { memo, useCallback } from 'react';
import { View, Text } from 'react-native';
import styled from 'styled-components';
import { widthPercentageToDP as wp, heightPercentageToDP } from 'react-native-responsive-screen';
import { useTranslation } from 'react-i18next';
import { BorderlessButton } from 'react-native-gesture-handler';

import { IProvider } from 'core/reducers';
import { LikeButton, ProviderImage, RectButton } from 'atoms';

import { IInfoStopAcceptingOrders } from 'core/types';
import { getDistance } from 'helpers/getProviderLocation';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';
import { navigate } from 'services/NavigationService';
import { SCREEN_WIDTH } from 'services/PlatformService';

import { IProviderInfo, ProviderInfo } from '../ProviderInfo';

export enum ProviderCardTheme {
  favorites = 'favorites',
  basic = 'basic',
  ratings = 'ratings',
  list = 'list',
}

interface IProps extends IProvider {
  isGuest: boolean;
  isOfflineTerminal: boolean;
  distance: number;
  time_zone: string;
  providerIconUrl: string;
  infoStopAcceptingOrders?: IInfoStopAcceptingOrders;
  mode?: ProviderCardTheme;
  user_rating?: number;
  can_be_rated?: boolean;
  order_items?: Array<any>;
  provider_id?: number;
  shop_name?: string;
  addToFavorites: () => void;
  onPress?: () => void;
}

export const ProviderCard = memo((props: IProps) => {
  const {
    backgroundImage,
    address,
    name,
    likes,
    rating = { score: 0, score_counter: 0 },
    preparationTime,
    keywords,
    addToFavorites,
    isGuest,
    favorite,
    workingHoursCurrentInfo,
    providerIconUrl,
    time_zone,
    distance,
    isOfflineTerminal,
    infoStopAcceptingOrders,
    working_hours,
    mode = ProviderCardTheme.basic,
    user_rating,
    can_be_rated,
    id,
    order_items,
    provider_id,
    shop_name,
    onPress,
    has_delivery,
    is_active_vessels,
    dine_in_settings,
  } = props;

  const distanceKM = getDistance(distance);

  const providerInfoProps: IProviderInfo = {
    distance: distanceKM,
    likes,
    rating,
    preparationTime,
    workingHours: working_hours,
    time_zone,
    infoStopAcceptingOrders,
    workingHoursCurrentInfo,
    isOfflineTerminal,
    keywords,
    user_rating,
    can_be_rated,
    fullKeywords: false,
    is_active_vessels,
  };

  const onPressRateOrder = useCallback(() => {
    navigate('RateOrder', {
      orderID: id,
      orderProducts: order_items,
      providerID: provider_id,
      providerLogo: providerIconUrl,
      providerName: shop_name,
      backgroundImage: backgroundImage,
      status: undefined,
    });
  }, [id, order_items, provider_id, providerIconUrl, shop_name, backgroundImage]);

  const { t } = useTranslation('ordersHistory');

  const addToFavoritesHandler = useCallback(() => {
    addToFavorites();
  }, [addToFavorites]);

  return (
    <>
      <Wrapper activeOpacity={0.8} onPress={onPress}>
        <ProviderImage
          imageUrl={backgroundImage}
          providerIconUrl={providerIconUrl}
          address={address}
          providerName={name}
          height={173}
          isSmall={true}
          has_delivery={has_delivery}
          has_dine_in={dine_in_settings?.is_enabled}
        />

        <ProviderInfo {...providerInfoProps} mode={mode} />

        {can_be_rated && (
          <RateOrder>
            <RateOrderBtn onPress={onPressRateOrder}>
              <RateText>{t('Rate Now')}</RateText>
            </RateOrderBtn>
          </RateOrder>
        )}
      </Wrapper>
      {!isGuest && mode !== ProviderCardTheme.ratings && (
        <LikeWrapper>
          <LikeOpacity onPress={addToFavoritesHandler} activeOpacity={0.8}>
            <Like isLiked={favorite} color="#fff" width={20.3} height={17.8} />
          </LikeOpacity>
        </LikeWrapper>
      )}
    </>
  );
});

const Wrapper = styled(RectButton)`
  width: ${wp(91.5)};
  margin-bottom: ${heightPercentageToDP(2.5)};
  align-self: center;
  position: relative;
`;

const Like = styled(LikeButton)``;

const RateOrder = styled(View)`
  background: ${COLORS.charcoal};
  align-self: center;
  padding: 0 16px 16px;
  width: 100%;
`;

const RateOrderBtn = styled(RectButton)`
  align-items: center;
  padding: 10px 0;
  border-width: 1px;
  border-color: ${COLORS.charcoalMedium};
  background: ${COLORS.charcoal};
  width: 100%;
  align-self: center;
`;

const RateText = styled(Text)`
  font-family: ${getFontFamily('WorkSans', 700)};
  text-transform: uppercase;
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.eggWhite};
`;

const LikeOpacity = styled(BorderlessButton)`
  height: 50;
  width: 50;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const LikeWrapper = styled(View)`
  position: absolute;
  right: ${(SCREEN_WIDTH - wp(91.5)) / 2};
  top: 5;
`;
