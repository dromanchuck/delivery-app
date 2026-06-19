import React, { useEffect, useState, useRef, useLayoutEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
import { useIsFocused } from '@react-navigation/core';
import LinearGradient from 'react-native-linear-gradient';
import ReAnimated, { Extrapolate, interpolateNode, useValue, event } from 'react-native-reanimated';

import { Button, EButtonTheme, Icon, EIconsNames, Header } from 'atoms';
import { EcoGameHeader } from 'molecules';
import { VesselMenu } from 'organisms';

import {
  selectNeedCutlery,
  selectNeedBags,
  selectCartProviders,
  selectReducedCO2,
  selectProductsWithPackaging,
  selectShowVesselHint,
  selectCartReceiveType,
} from 'core/selectors';

import { changeReducedCO2, changeReceiveType, toggleCutlery, toggleBags } from 'core';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';
import { ReceiveType } from 'core/types';
import { isIOS } from 'services/PlatformService';

import { HEADER_HEIGHT } from './contants';
import { Inspirations } from './Inspirations';
import { SwitchElement } from './SwitchElement';
import { Section } from './Section';
import { PackagingSection } from './PackagingSection';

interface IProps {
  navigation: any;
}

const SCROLL_VALUE = 115;

const gradientProps = {
  start: { x: 0, y: 0 },
  end: { x: 0, y: 1 },
  colors: ['rgba(23, 124, 54, 1)', 'rgba(23, 124, 54, 0.8)', 'rgba(23, 124, 54, 0)'],
};

export const EcoGame = ({ navigation }: IProps) => {
  const { t } = useTranslation('ecoGame');
  const { bottom, top } = useSafeAreaInsets();
  const receiveType = useSelector(selectCartReceiveType);
  const defaultIsDelivery = receiveType === ReceiveType.delivery;
  const needCutlery = useSelector(selectNeedCutlery);
  const needBags = useSelector(selectNeedBags);
  const dispatch = useDispatch();
  const providers = useSelector(selectCartProviders);
  const reducedCO2 = useSelector(selectReducedCO2);
  const showVesselHint = useSelector(selectShowVesselHint);

  const {
    julienneVesselsProducts,
    amountOfTrueJulienneVessels,
    amountOfTrueAllProductsToggles,
    allProducts,
  } = useSelector(selectProductsWithPackaging);

  const isDigitalInvoiceOn = true;
  const [isDelivery, setIsDelivery] = useState(providers.has_delivery ? defaultIsDelivery : false);
  const [isCulturyDisabled, setIsCulturyDisabled] = useState(!needCutlery);
  const [isReducedCO2On, setIsReducedCO2On] = useState(reducedCO2);
  const [isBagsDisabled, setIsBagsDisabled] = useState(!needBags);

  const vesselMenuRef = useRef(null);
  const isFocused = useIsFocused();
  const scrollY = useValue(0);
  const onScroll = event([{ nativeEvent: { contentOffset: { y: scrollY } } }]);

  const translateY = interpolateNode(scrollY, {
    inputRange: [0, SCROLL_VALUE],
    outputRange: [0, -SCROLL_VALUE],
    extrapolate: Extrapolate.CLAMP,
  });

  const productsToggles = isDelivery ? julienneVesselsProducts.length : allProducts.length;
  const amoutOfToggles = (isDelivery ? 3 : 4) + productsToggles;

  const currentEcoAmount = isDelivery
    ? Number(isDigitalInvoiceOn) + Number(isCulturyDisabled) + Number(isReducedCO2On) + amountOfTrueJulienneVessels
    : Number(isDigitalInvoiceOn) +
      Number(isCulturyDisabled) +
      Number(isReducedCO2On) +
      Number(isBagsDisabled) +
      amountOfTrueAllProductsToggles;

  const [ecoValue, setEcoValue] = useState(() => currentEcoAmount / amoutOfToggles);
  const isMountedRef = useRef(false);

  useEffect(() => {
    if (isMountedRef.current) {
      dispatch(changeReducedCO2(isReducedCO2On));

      return;
    }
  }, [isReducedCO2On, dispatch, isMountedRef]);

  useEffect(() => {
    if (isMountedRef.current) {
      dispatch(changeReceiveType(isDelivery ? ReceiveType.delivery : ReceiveType.pickUp));

      return;
    }
  }, [isDelivery, dispatch, isMountedRef]);

  useEffect(() => {
    if (isMountedRef.current) {
      dispatch(toggleCutlery(!isCulturyDisabled));

      return;
    }
  }, [isCulturyDisabled, isMountedRef, dispatch]);

  useEffect(() => {
    if (isMountedRef.current) {
      dispatch(toggleBags(!isBagsDisabled));

      return;
    }
    isMountedRef.current = true;
  }, [isBagsDisabled, isMountedRef, dispatch]);

  useLayoutEffect(() => {
    setEcoValue(() => currentEcoAmount / amoutOfToggles);
  }, [amoutOfToggles, currentEcoAmount, setEcoValue]);

  useEffect(() => {
    if (showVesselHint && amountOfTrueJulienneVessels > 0 && isFocused) {
      requestAnimationFrame(() => vesselMenuRef?.current?.show());
    }
  }, [showVesselHint, vesselMenuRef, amountOfTrueJulienneVessels, isFocused]);

  return (
    <>
      <Background>
        <TopBackground style={{ height: HEADER_HEIGHT - 100 }} />
        <BottomBackground />
      </Background>
      <HeaderContainer style={{ paddingTop: top }}>
        <Header containerStyle={styles.header} text={t('Level of sustainability')} onPress={navigation.goBack}>
          <Icon name={EIconsNames.arrow} width={24} height={24} />
        </Header>
        <Gradient {...gradientProps} />
      </HeaderContainer>
      <View>
        <ReAnimated.ScrollView
          contentContainerStyle={{ paddingTop: HEADER_HEIGHT, paddingBottom: isIOS ? 100 : 70 }}
          onScroll={onScroll}
          scrollEventThrottle={16}>
          <SectionSeparator />
          <Section
            title={t('Disposable cutlery and bags')}
            description={t('You can reduce the waste by skipping disposable cutlery and bags')}
            isActive={isBagsDisabled || isCulturyDisabled}>
            <SwitchElement
              name={t('I don’t need disposable cutlery')}
              value={isCulturyDisabled}
              onChange={setIsCulturyDisabled}
            />
            {!isDelivery && (
              <SwitchElement
                withBorder={false}
                name={t('I don’t need disposable bags')}
                value={isBagsDisabled}
                onChange={setIsBagsDisabled}
              />
            )}
          </Section>
          <SectionSeparator />
          <PackagingSection isDelivery={isDelivery} />
          <SectionSeparator />
          <Section
            title={t('Digital invoice')}
            description={t('To save paper, we will send you the invoice via email')}
            isActive>
            <SwitchElement
              withBorder={false}
              disabled={true}
              name={t('I want a digital invoice')}
              value={isDigitalInvoiceOn}
              onChange={() => {}}
            />
          </Section>
          <SectionSeparator />
          {isDelivery ? (
            <Section
              title={t('Don’t you want to pick up yourself?')}
              description={t('You can actively reduce CO2 emissions, if you pick up your order in a CO2 neutral way')}
              isActive>
              <Inspirations />
              <Button
                containerStyle={styles.button}
                onPress={() => {
                  setIsReducedCO2On(true);
                  setIsDelivery(false);
                }}
                theme={EButtonTheme.greenWithEggWhite}
                text={t('I’ll pick up myself')}
              />
            </Section>
          ) : (
            <Section
              title={t('Reduce CO2 emissions')}
              description={t('You can actively reduce CO2 emissions, if you pick up your order in a CO2 neutral way')}
              isActive={isReducedCO2On}>
              <SwitchElement name={t('I’m coming CO2 neutral')} value={isReducedCO2On} onChange={setIsReducedCO2On} />
              <Inspirations lightTitle={true} />
            </Section>
          )}

          <SectionSeparator />
          <SectionSeparator />
          <Footer bottomOffset={bottom}>
            <FooterText>{t('Thank you very much for helping us to decrease the waste and CO2 emissions')}</FooterText>
          </Footer>
        </ReAnimated.ScrollView>
        <EcoGameContainer
          style={{ height: HEADER_HEIGHT, ...StyleSheet.absoluteFillObject, transform: [{ translateY }] }}>
          <EcoGameHeader value={ecoValue} scrollY={scrollY} />
        </EcoGameContainer>
      </View>
      {isMountedRef.current ? <VesselMenu ref={vesselMenuRef} /> : null}
    </>
  );
};

const SectionSeparator = styled(View)`
  height: 8px;
  width: 100%;
  background-color: ${COLORS.lightGray};
`;

const Footer = styled(View)<{ bottomOffset: number }>`
  width: 100%;
  background-color: ${COLORS.lightGray};
  padding: 25px 16px ${({ bottomOffset }) => bottomOffset + 25}px 16px;
`;

const FooterText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  font-size: 14px;
  line-height: 20px;
  color: ${COLORS.charcoalLight};
`;

const styles = StyleSheet.create({
  button: {
    alignSelf: 'center',
    marginBottom: 20,
  },
  header: {
    backgroundColor: 'transparent',
  },
});

const TopBackground = styled(View)`
  background-color: ${COLORS.green};
`;

const BottomBackground = styled(View)`
  ${isIOS ? `background-color: ${COLORS.lightGray};` : ''}
  flex: 1;
`;

const Background = styled(View)`
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
`;

const HeaderContainer = styled(View)`
  width: 100%;
  z-index: 100;
`;

const EcoGameContainer = styled(ReAnimated.View)``;

const Gradient = styled(LinearGradient)`
  width: 100%;
  position: absolute;
  top: 0;
  height: 88px;
`;
