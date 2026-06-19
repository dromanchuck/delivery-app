import React from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import i18next from 'i18next';
import { View, Text, Linking, Image } from 'react-native';

import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';

import { emptyShops } from 'assets/img';
import { SCREEN_HEIGHT } from 'services/PlatformService';
import { TouchableOpacity } from 'atoms';

import { COLORS } from 'core/constants';

import { RecommendBanner } from 'molecules/RecommendBanner';
import { getFontFamily } from 'services/FontService';

export const EmptyProvidersList = () => {
  const { t } = useTranslation('providersList');

  const goToVesselsInfo = () => {
    Linking.openURL('https://julienne.com/guide');
  };

  return (
    <EmptyList>
      <CustomImage source={emptyShops} />
      <Title>{t('EmptyProvidersListTitle')}</Title>
      <SubText>{t('EmptyProvidersListSubTitle')}</SubText>
      <Container>
        <Line />
        <MainText>{t('EmptyProvidersListText')}</MainText>
      </Container>
      <RecommendBannerWrapper>
        <RecommendBanner />
      </RecommendBannerWrapper>
      <TouchableOpacity onPress={goToVesselsInfo}>
        <VesselBtnText>{t('Read exciting articles in our Food Blog')}</VesselBtnText>
      </TouchableOpacity>
    </EmptyList>
  );
};

const EmptyList = styled(View)`
  margin: 0 16px;
`;

const Title = styled(Text)`
  font-size: 24px;
  line-height: 24px;
  color: ${COLORS.charcoal};
  padding: 24px 0 8px;
  text-align: center;
  letter-spacing: 0.4px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
`;

const SubText = styled(Text)`
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoalLight};
  font-style: normal;
  font-weight: normal;
  padding: 0 3% 24px;
  min-width: 70%;
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  text-align: center;
`;

const RecommendBannerWrapper = styled(View)`
  width: ${wp(100) - 32};
  align-self: center;
  margin-top: 32px;
  margin-bottom: 14px;
`;

const MainText = styled(Text)`
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoal};
  font-style: normal;
  font-weight: normal;
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  text-align: left;
  margin-left: 16;
`;

const Line = styled(View)`
  width: 2;
  height: 100%;
  background: ${COLORS.green};
`;

const Container = styled(View)`
  flex-direction: row;
  align-items: center;
`;

const VesselBtnText = styled(Text)`
  font-size: 16px;
  line-height: 24px;
  text-align: center;
  color: ${COLORS.green};
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  padding-top: 8px;
`;

const CustomImage = styled(Image)`
  width: ${SCREEN_HEIGHT < 825 && i18next.language === 'de'
    ? hp(15) * 1.16
    : SCREEN_HEIGHT < 740
    ? hp(14) * 1.16
    : hp(22) * 1.16};
  height: ${SCREEN_HEIGHT < 825 && i18next.language === 'de' ? hp(15) : SCREEN_HEIGHT < 740 ? hp(14) : hp(22)};
  margin: ${SCREEN_HEIGHT < 740 ? '10px auto 0px' : '34px auto 0px'};
`;
