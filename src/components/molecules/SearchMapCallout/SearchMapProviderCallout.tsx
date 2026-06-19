import { View, Text, Image, TouchableOpacity } from 'react-native';
import React, { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { heightPercentageToDP, widthPercentageToDP } from 'react-native-responsive-screen';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

import {
  MapCallout,
  Button,
  FadeTransition,
  StatusProviderContainer as StatusProvider,
  EButtonTheme,
  LikeButton,
  KeywordLabel,
  Icon,
  EIconsNames,
} from 'atoms';
import styled from 'styled-components';
import { getFontFamily } from 'services/FontService';
import { IMapLocation, ICategories } from 'core';
import { Tags, TagsModes } from '../Tags';
import { getProviderLocations } from 'helpers';
import { logo } from 'assets/img';
import { COLORS } from 'core/constants';

interface IProps {
  data: any;
  onPress: (data: IMapLocation) => void;
  hasAccessLocation: boolean | null;
  userCoordinates: { longitude: number; latitude: number } | null;
  changeFavoritePotentialShop: (data: IMapLocation) => void;
  isGuest: boolean;
}

export const SearchMapProviderCallout = memo(
  ({ data, onPress, hasAccessLocation, userCoordinates, changeFavoritePotentialShop, isGuest }: IProps) => {
    const { t } = useTranslation('search');
    const { t: tRecommendShop } = useTranslation('recommendProvider');

    const {
      name,
      likes,
      rating,
      preparationTime,
      keywords,
      coordinates,
      workingHoursCurrentInfo,
      providerIconUrl,
      time_zone,
      isOfflineTerminal,
      infoStopAcceptingOrders,
      provider_type,
      working_hours,
      has_delivery,
      favorite,
      is_active_vessels,
      dine_in_settings,
    } = data;

    const providerDistance =
      coordinates && userCoordinates && userCoordinates?.latitude !== 0 && userCoordinates?.longitude !== 0
        ? getProviderLocations(
            [userCoordinates?.latitude, userCoordinates?.longitude],
            [coordinates.coordinates[1], coordinates.coordinates[0]],
            'kilometers',
          )
        : null;

    const isPotentialShop = provider_type === 'POTENTIAL_SHOP';
    const label = keywords?.find(item => item?.type === 'LABEL');
    const filteredKeyword = keywords?.filter(item => item?.type != 'LABEL');

    return (
      <MapCallout>
        <FadeTransition>
          <MainContainer>
            <MainInfoContainer>
              <ProviderLogo source={providerIconUrl ? { uri: providerIconUrl } : logo} />
            </MainInfoContainer>

            <Info>
              <MainTextContainer>
                <Name>{name}</Name>
                <AddressBox>
                  <Address>{t('Pick up')}</Address>
                  {has_delivery && (
                    <>
                      <Dot />
                      <Address>{t('Delivery')}</Address>
                    </>
                  )}
                  {Boolean(dine_in_settings?.is_enabled) && (
                    <>
                      <Dot />
                      <Address>{t('Dine in')}</Address>
                    </>
                  )}
                </AddressBox>

                {isPotentialShop && !isGuest && (
                  <ImgWrapper>
                    <IconWrapper activeOpacity={0.8} onPress={() => changeFavoritePotentialShop(data)}>
                      <LikeButton
                        isLiked={favorite}
                        color={COLORS.charcoalLight}
                        bg={COLORS.charcoalLight}
                        width={20.3}
                        height={17.8}
                      />
                    </IconWrapper>
                  </ImgWrapper>
                )}
              </MainTextContainer>
              <Divider />
              <MainTextContainer>
                <WHInfo>
                  <View>
                    <Status>
                      {workingHoursCurrentInfo && !isPotentialShop && (
                        <StatusProvider
                          workingHoursCurrentInfo={workingHoursCurrentInfo}
                          time_zone={time_zone}
                          isOfflineTerminal={isOfflineTerminal}
                          infoStopAcceptingOrders={infoStopAcceptingOrders}
                          workingHours={working_hours}
                        />
                      )}
                    </Status>

                    {isPotentialShop && (
                      <PotentialShopInfo>
                        <NoWorkingHours>{tRecommendShop('Not yet on julienne')}</NoWorkingHours>
                        <PotentialShopTags>
                          <Tags
                            likes={likes}
                            distance={hasAccessLocation ? providerDistance : null}
                            mode={TagsModes.small}
                          />
                        </PotentialShopTags>
                      </PotentialShopInfo>
                    )}
                  </View>
                  {is_active_vessels && <Icon name={EIconsNames.juliennePackaging} />}
                </WHInfo>

                {!isPotentialShop && (
                  <KeywordsContainer>
                    <Keywords>
                      {filteredKeyword
                        ? filteredKeyword.map(({ name, id }: ICategories, index: number) => {
                            const isFirst = index === 0;

                            return (
                              <Keyword key={name + id}>
                                {!isFirst && <Dot />}
                                <KeywordsText>{name}</KeywordsText>
                              </Keyword>
                            );
                          })
                        : null}
                    </Keywords>
                    <Label label={label} />
                  </KeywordsContainer>
                )}
              </MainTextContainer>
              {!isPotentialShop && (
                <MainTextContainer>
                  <DividerTags />
                  <Tags
                    score={rating.score}
                    scoreCounter={rating.score_counter}
                    likes={likes}
                    preparationTime={preparationTime}
                    distance={hasAccessLocation ? providerDistance : null}
                    mode={TagsModes.big}
                  />
                </MainTextContainer>
              )}
            </Info>

            <ButtonBox>
              <StyledButton
                text={isPotentialShop ? tRecommendShop('Recommend shop') : t('Order here')}
                onPress={() => onPress(data)}
                isFullWidth={true}
                height={48}
                theme={EButtonTheme.red}
              />
            </ButtonBox>
          </MainContainer>
        </FadeTransition>
      </MapCallout>
    );
  },
);

const MainContainer = styled(View)`
  padding: 34px 0 34px;
  width: 100%;
`;

const MainInfoContainer = styled(View)`
  position: absolute;
  left: 16px;
  top: -28px;
`;

const MainTextContainer = styled(View)`
  margin: 0 16px;
  align-items: flex-start;
`;

const StyledButton = styled(Button)`
  text-transform: uppercase;
`;

const ButtonBox = styled(View)`
  margin: 12px 16px 0;
`;

const Info = styled(View)`
  margin-bottom: ${heightPercentageToDP(1)};
  width: ${wp(100)};
`;

const Address = styled(Text)`
  font-size: 16px;
  line-height: 20px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  color: ${COLORS.eggWhite};
  margin-right: 8px;
`;

const AddressBox = styled(View)`
  justify-content: flex-start;
  flex-direction: row;
  align-items: center;
`;

const Name = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 24px;
  line-height: 36px;
  color: ${COLORS.eggWhite};
`;

const Keywords = styled(View)`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  height: ${heightPercentageToDP(2.7)};
  overflow: hidden;
  flex: 1;
  padding-right: 16;
`;

const KeywordsText = styled(Text)`
  margin-right: 8px;
  color: ${COLORS.eggWhite};
  font-size: 16px;
  line-height: 20px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
`;

const Dot = styled(View)`
  display: flex;
  align-items: center;
  background: ${COLORS.eggWhite};
  width: 4px;
  height: 4px;
  border-radius: 25px;
  margin-right: 8px;
`;

const Keyword = styled(View)`
  flex-direction: row;
  align-items: center;
`;

const Status = styled(View)`
  padding: 3px 0 0;
`;

const ProviderLogo = styled(Image)`
  width: 56px;
  height: 56px;
  border-radius: 28px;
  border-width: 2px;
  border-color: ${COLORS.charcoal};
`;

const NoWorkingHours = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-weight: bold;
  font-size: 12px;
  line-height: 12px;
  color: ${COLORS.charcoal};
  background: ${COLORS.saffron};
  padding: 4px 12px;
  font-size: 12px;
  line-height: 16px;
  text-transform: uppercase;
  width: auto;
`;

const Divider = styled(View)`
  width: 100%;
  height: 1px;
  background: ${COLORS.charcoalMedium};
  margin: 16px 0;
`;

const DividerTags = styled(View)`
  width: 100%;
  height: 1px;
  background: ${COLORS.charcoalMedium};
  margin: 16px 0 0;
`;

const PotentialShopInfo = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`;

const PotentialShopTags = styled(View)`
  flex-direction: row;
  margin-right: -16px;
`;

const IconWrapper = styled(TouchableOpacity)`
  width: 44;
  height: 44;
  border-radius: 32px;

  align-items: center;
  justify-content: center;

  padding-top: 1;
  padding-right: 2;
`;

const ImgWrapper = styled(View)`
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  position: absolute;
  top: -6px;
  right: -12px;
`;

const Label = styled(KeywordLabel)`
  margin-right: 0;
`;

const KeywordsContainer = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
`;

const WHInfo = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;
