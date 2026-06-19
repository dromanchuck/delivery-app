import React, { useCallback, useLayoutEffect, useMemo } from 'react';
import styled from 'styled-components';
import { View, Text, Animated, Easing } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/core';

import { EcoGameCircleProgress } from 'molecules';
import { Icon, EIconsNames, RectButton } from 'atoms';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';

import { ReceiveType } from 'core/types';

import {
  selectNeedCutlery,
  selectNeedBags,
  selectProductsWithPackaging,
  selectReducedCO2,
  selectCartReceiveType,
} from 'core/selectors';

export const EcoGameBanner = () => {
  const { t } = useTranslation('cart');
  const isReducedCO2On = useSelector(selectReducedCO2);
  const isCulturyDisabled = !useSelector(selectNeedCutlery);
  const isBagsDisabled = !useSelector(selectNeedBags);
  const receiveType = useSelector(selectCartReceiveType);
  const isDelivery = receiveType === ReceiveType.delivery;
  const navigation = useNavigation();

  const isDigitalInvoiceOn = true;

  const {
    julienneVesselsProducts,
    amountOfTrueJulienneVessels,
    amountOfTrueAllProductsToggles,
    allProducts,
  } = useSelector(selectProductsWithPackaging);

  const productsToggles = !isDelivery ? allProducts.length : julienneVesselsProducts.length;
  const amoutOfToggles = (!isDelivery ? 4 : 3) + productsToggles;

  const currentAmount = !isDelivery
    ? Number(isDigitalInvoiceOn) +
      Number(isCulturyDisabled) +
      Number(isReducedCO2On) +
      Number(isBagsDisabled) +
      amountOfTrueAllProductsToggles
    : Number(isDigitalInvoiceOn) + Number(isCulturyDisabled) + Number(isReducedCO2On) + amountOfTrueJulienneVessels;

  const ecoValue = currentAmount / amoutOfToggles;
  const progress = useMemo(() => new Animated.Value(ecoValue), [ecoValue]);

  useLayoutEffect(() => {
    Animated.timing(progress, {
      toValue: ecoValue,
      duration: 300,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start();
  }, [progress, ecoValue]);

  const onPress = useCallback(() => {
    navigation.navigate('EcoGame');
  }, [navigation]);

  return (
    <Container onPress={onPress} activeOpacity={0.8}>
      <EcoGameCircleProgress scale={1} animatedValue={progress} isSmall={true} />
      <Wrapper>
        <TextBlock>
          <TitleWrapper>
            <Title>{ecoValue === 1 ? t('Environment hero!') : t('Increase sustainability')}</Title>
          </TitleWrapper>
          <SubTitle>{ecoValue === 1 ? t('Sustainability maxed out') : t('More options available')}</SubTitle>
        </TextBlock>
        <Arrow>
          <RightBlock>
            <IconWrapper>
              <Icon name={EIconsNames.ecoGameBanner} width={148} height={80} />
            </IconWrapper>
            <ArrowWrapper>
              <Icon name={EIconsNames.rightArrow} width={8} height={14} />
            </ArrowWrapper>
          </RightBlock>
        </Arrow>
      </Wrapper>
    </Container>
  );
};

const IconWrapper = styled(View)`
  width: 72;
  align-items: center;
  margin-right: -16;
`;

const Container = styled(RectButton)`
  flex-direction: row;
  align-items: center;
  background: ${COLORS.green};
  padding-left: 16px;
`;

const TextBlock = styled(View)`
  flex: 1;
  margin-left: 16px;
  z-index: 100;
`;

const Title = styled(Text)`
  font-size: 18px;
  line-height: 28px;
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  padding-top: 16;
`;

const SubTitle = styled(Text)`
  font-size: 14px;
  line-height: 20px;
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('AlegreyaSans', 400)};
`;

const TitleWrapper = styled(View)`
  flex-direction: row;
  align-items: center;
  z-index: 100;
`;

const Arrow = styled(View)`
  align-items: center;
  justify-content: center;
`;

const Wrapper = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  flex: 1;
`;

const RightBlock = styled(View)`
  flex-direction: row;
`;

const ArrowWrapper = styled(View)`
  align-items: center;
  justify-content: center;
  margin-left: 26;
  padding-right: 16;
`;
