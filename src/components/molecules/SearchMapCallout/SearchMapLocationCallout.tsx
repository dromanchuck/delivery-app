import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import React, { memo } from 'react';
import { MapCallout, Icon, EIconsNames, Button, FadeTransition, EButtonTheme } from 'atoms';
import styled from 'styled-components';
import { getFontFamily } from 'services/FontService';
import { IMapLocation } from 'core';
import { useTranslation } from 'react-i18next';
import { logo } from 'assets/img';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { getProviderLocations } from 'helpers';
import { COLORS } from 'core/constants';

interface IProps {
  data: IMapLocation;
  onPress: (data: IMapLocation) => void;
  providers: any;
  hasAccessLocation: boolean | null;
  userCoordinates: { longitude: number; latitude: number } | null;
}

export const SearchMapCallout = memo(({ data, onPress, providers, hasAccessLocation, userCoordinates }: IProps) => {
  const { name, icon_location_type_url, coordinates, parents, icon_url } = data;
  const { t } = useTranslation('search');
  const subTitle: string = String(parents?.map(({ name }: any) => name).join(', '));

  const locationDistance =
    coordinates && userCoordinates && userCoordinates?.latitude !== 0 && userCoordinates?.longitude !== 0
      ? getProviderLocations(
          [userCoordinates?.latitude, userCoordinates?.longitude],
          [coordinates.coordinates[1], coordinates.coordinates[0]],
          'kilometers',
        )
      : null;

  return (
    <MapCallout>
      <FadeTransition>
        <MainContainer>
          <MainInfoContainer>
            <MainTextContainer>
              <TitleText>{name}</TitleText>
              <InfoContainer>
                {hasAccessLocation && (
                  <Info>
                    <InfoItem>
                      <InfoItemText>
                        {locationDistance?.value} {locationDistance?.unit}
                      </InfoItemText>
                    </InfoItem>
                  </Info>
                )}
                <SubtitleText>{subTitle}</SubtitleText>
              </InfoContainer>
            </MainTextContainer>
            <TouchableOpacity activeOpacity={1}></TouchableOpacity>
          </MainInfoContainer>

          <Divider />
          <Provider>
            {Boolean(providers && providers.length) &&
              providers.slice(0, 6).map(({ icon_url, id }: any, idx: number) => {
                return (
                  <Logo key={id}>
                    <ImgIcon source={Boolean(icon_url) ? { uri: icon_url } : logo} />
                  </Logo>
                );
              })}
            {providers?.length > 6 && (
              <Logo>
                <MoreProvider>
                  <Count>+{providers.length - 6}</Count>
                </MoreProvider>
              </Logo>
            )}
          </Provider>
          <ButtonBox>
            <StyledButton
              text={t('Browse here')}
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
});

const MainContainer = styled(View)`
  padding: 16px 0 34px;
  width: 100%;
`;

const MainInfoContainer = styled(View)`
  flex-direction: row;
  justify-content: flex-start;
  align-items: flex-start;
  width: 100%;
`;

const MainTextContainer = styled(View)`
  margin-left: 15px;
  margin-right: 33;
  align-items: flex-start;
`;

const TitleText = styled(Text)`
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('WorkSans')};
  font-weight: bold;
  font-size: 16px;
  line-height: 20px;
  padding-bottom: 8px;
`;

const SubtitleText = styled(Text)`
  font-size: 16px;
  line-height: 28px;
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('Alegreya')};
  margin-top: -2px;
  width: ${wp(100) - 170};
`;

const InfoItem = styled(View)`
  margin-right: 16;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  padding: 4px 12px;
  background: ${COLORS.green};
`;

const Info = styled(View)`
  align-items: center;
  flex-direction: row;
`;

const InfoItemText = styled(Text)`
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('WorkSans')};
  font-weight: bold;
  font-size: 12px;
  line-height: 16px;
  margin-left: 3;
  text-transform: uppercase;
`;

const InfoContainer = styled(View)`
  flex-direction: row;
  align-items: flex-start;
  margin-top: 5;
`;

const Provider = styled(View)`
  flex-direction: row;
  margin: 17px 17px 0 26px;
`;

const StyledButton = styled(Button)`
  text-transform: uppercase;
`;

const ImgIcon = styled(Image)`
  width: 36px;
  height: 36px;
  border-radius: 18px;
`;

const Logo = styled(View)`
  margin-left: -10px;
  border: 2px solid ${COLORS.charcoal};
  border-radius: 18px;
  width: 38px;
  height: 38px;
  overflow: hidden;
  align-items: center;
  justify-content: center;
`;

const Divider = styled(View)`
  background: ${COLORS.charcoalMedium};
  height: 1px;
  width: 100%;
  margin-top: 16px;
`;

const ButtonBox = styled(View)`
  margin: 17px 17px 0;
`;

const MoreProvider = styled(View)`
  background: ${COLORS.tabasco};
  width: 36px;
  height: 36px;
  align-items: center;
  justify-content: center;
`;

const Count = styled(Text)`
  color: ${COLORS.eggWhite};
  font-size: 18px;
  line-height: 32px;
  font-family: ${getFontFamily('AlegreyaSans')};
  font-weight: bold;
`;
