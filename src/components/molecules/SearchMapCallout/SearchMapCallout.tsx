import { View, Text, Image } from 'react-native';
import React from 'react';
import { MapCallout, Icon, EIconsNames, Button, EButtonTheme } from 'atoms';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';

import { getFontFamily } from 'services/FontService';
import { IMapLocation } from 'core/types';
interface IProps {
  data: IMapLocation;
  onPress: (data: IMapLocation) => void;
  hasAccessLocation: boolean | null;
}

export const SearchMapCallout = ({ data, onPress, hasAccessLocation }: IProps) => {
  const { total_providers_count, distance, name, subTitle, icon_url } = data;
  const { t } = useTranslation('search');

  return (
    <MapCallout>
      <MainContainer>
        <MainInfoContainer>
          <ImgIcon source={{ uri: icon_url }} />
          <MainTextContainer>
            <TitleText>{name}</TitleText>
            <SubtitleText>{subTitle}</SubtitleText>
          </MainTextContainer>
        </MainInfoContainer>
        <InfoContainer>
          <InfoItem>
            <Icon name={EIconsNames.mapProvider} width={12} height={12} />
            <InfoItemText>
              {total_providers_count} {t('providers')}
            </InfoItemText>
          </InfoItem>
          {hasAccessLocation && (
            <InfoItem>
              <Icon name={EIconsNames.locationPinGray} width={10.6} height={12.4} />
              <InfoItemText>{(distance / 1000).toFixed(1)} km</InfoItemText>
            </InfoItem>
          )}
        </InfoContainer>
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
    </MapCallout>
  );
};

const MainContainer = styled(View)`
  padding: 34px 0 34px;
  width: 100%;
`;

const MainInfoContainer = styled(View)`
  flex-direction: row;
  justify-content: flex-start;
  align-items: flex-start;
  padding-left: 16;
  padding-right: 13;
`;

const MainTextContainer = styled(View)`
  margin-left: 15px;
  margin-right: 33;
`;

const TitleText = styled(Text)`
  color: #07010f;
  font-size: 16;
  line-height: 16;
  font-family: ${getFontFamily('text', 'semibold')};
`;

const SubtitleText = styled(Text)`
  color: rgba(134, 134, 134, 0.64);
  font-size: 14;
  line-height: 18;
  font-family: ${getFontFamily('text', 'regular')};
  margin-top: 4;
`;

const InfoItem = styled(View)`
  margin-right: 13;
  flex-direction: row;
  align-items: center;
  justify-content: center;
`;

const InfoItemText = styled(Text)`
  color: rgba(134, 134, 134, 0.64);
  font-size: 12;
  font-family: ${getFontFamily('text', 'semibold')};
  margin-left: 3;
`;

const InfoContainer = styled(View)`
  flex-direction: row;
  margin-top: 15;
  margin-left: 16;
`;

const StyledButton = styled(Button)`
  text-transform: uppercase;
`;

const ImgIcon = styled(Image)`
  width: 32px;
  height: 32px;
  border-radius: 16px;
`;

const ButtonBox = styled(View)`
  margin: 12px 16px 0;
`;
