import React, { memo, useCallback } from 'react';
import { View, Text, TouchableOpacity, Image, ImageBackground } from 'react-native';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/core';
import { useSelector } from 'react-redux';

import { getFontFamily } from 'services/FontService';
import { CurrencyType } from 'core/types';
import { selectRecommendationSum } from 'core/selectors/RecommendProviderSelector';

import { selectIsGuest } from 'core/selectors';
import { COLORS } from 'core/constants';
import { recommendPhoneBg, recommendPhone } from 'assets/img';

export const RecommendBanner = memo(() => {
  const { t } = useTranslation('recommendProvider');
  const { navigate } = useNavigation();

  const { amount, currency } = useSelector(selectRecommendationSum);
  const isGuest = useSelector(selectIsGuest);

  if (!Number(amount) || !currency) {
    return null;
  }

  const res = `${amount} ${CurrencyType[currency]}`;

  const onPress = useCallback(() => {
    navigate(isGuest ? 'Welcome' : 'RecommendProviderMain');
  }, [isGuest]);

  return (
    <Layout activeOpacity={0.8} onPress={onPress}>
      <IconBox>
        <CustomImage source={recommendPhone} />
      </IconBox>
      <Content source={recommendPhoneBg} resizeMode="cover">
        <LayoutText>{t('Recommend a shop now')}</LayoutText>
        <LayoutSubText>{t('earnShop', { amount: res })}</LayoutSubText>
      </Content>
    </Layout>
  );
});

const Layout = styled(TouchableOpacity)`
  background: ${COLORS.tabasco};
  flex-direction: row;
  height: 92px;
  position: relative;
`;

const IconBox = styled(View)`
  overflow: hidden;
  padding-left: 20;
  padding-right: 20;
  padding-top: 8;
`;

const Content = styled(ImageBackground)`
  justify-content: center;
  align-items: flex-start;
`;

const LayoutText = styled(Text)`
  font-weight: bold;
  font-size: 18px;
  line-height: 28px;
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('AlegreyaSans', 500)};
`;

const LayoutSubText = styled(Text)`
  font-weight: 500;
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('Alegreya', 500)};
`;

const CustomImage = styled(Image)`
  width: 70;
  height: 130;
  transform: rotate(-10deg);
`;
