import React, { useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { StackNavigationProp } from '@react-navigation/stack';
import { Image, StyleSheet, View, ScrollView, Text, ActivityIndicator, RefreshControl } from 'react-native';
import styled from 'styled-components';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FadeTransition, Icon, EIconsNames, Header } from 'atoms';
import { ReminderCircle } from 'molecules';
import { COLORS } from 'core/constants';
import { getCurrentVessel, setCurrentVessel } from 'core';
import { selectCurrentVessel, selectVesselIsLoading } from 'core/selectors';
import { getFontFamily } from 'services/FontService';

interface IProps {
  navigation: StackNavigationProp<{}>;
  route: { params: { id: number } };
}

export const Vessel = ({ navigation, route: { params } }: IProps) => {
  const { t } = useTranslation('vessels');
  const { id } = params;
  const dispatch = useDispatch();
  const vessel = useSelector(selectCurrentVessel);
  const isLoading = useSelector(selectVesselIsLoading);

  const goBackHandler = useCallback(() => navigation.goBack(), [navigation]);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    dispatch(getCurrentVessel(id));

    return () => {
      dispatch(setCurrentVessel(null));
    };
  }, [id, dispatch]);

  const onRefresh = useCallback(() => {
    dispatch(getCurrentVessel(id));
  }, [dispatch, id]);

  return (
    <Container style={{ paddingTop: insets.top }}>
      <Header text={t('Reusable dish')} onPress={goBackHandler} containerStyle={styles.header}>
        <Icon name={EIconsNames.arrow} width={22} height={20} />
      </Header>
      <WhiteContainer>
        {vessel ? (
          <FadeTransition>
            <GreenContainer />
            <ScrollContainer
              contentContainerStyle={{ paddingBottom: 100 }}
              refreshControl={
                <RefreshControl refreshing={isLoading} onRefresh={onRefresh} tintColor={COLORS.eggWhite} />
              }>
              <Logo source={{ uri: vessel?.logo_url }} />
              <TopInfo>
                <TimesUsed>
                  <TopInfoTitle>{t('Times used')}</TopInfoTitle>
                  <TimesUsedValue>{vessel.fill_counter}</TimesUsedValue>
                </TimesUsed>
                <Divider />
                <SavedWaste>
                  <TopInfoTitle>{t('Waste saved')}</TopInfoTitle>
                  <SaveWasteValueTitle>{vessel.waste_reduced.toFixed(2)} kg</SaveWasteValueTitle>
                </SavedWaste>
              </TopInfo>
              <Info>
                <Type>{vessel.type_name}</Type>

                <IndicatorContainer>
                  <ReminderCircle
                    indicator={vessel?.indicator}
                    daysRemaining={vessel?.daysRemaining}
                    isDark={false}
                    status={vessel.status}
                    textStyle={styles.reminderText}
                    topChild={
                      <RentedFrom>
                        {t('Rented at')} {vessel.rented_from}
                      </RentedFrom>
                    }
                  />
                </IndicatorContainer>
                <Description>{vessel.description}</Description>
                <Row>
                  <InfoTitle>{t('Weight')}</InfoTitle>
                  <InfoValue>{vessel.weight} g</InfoValue>
                </Row>
                <Row>
                  <InfoTitle>{t('Material')}</InfoTitle>
                  <InfoValue>{vessel.material}</InfoValue>
                </Row>
                <Row>
                  <InfoTitle>{t('Highlight')}</InfoTitle>
                  <InfoValue>{vessel.highlight}</InfoValue>
                </Row>
              </Info>
            </ScrollContainer>
          </FadeTransition>
        ) : (
          <ActivityIndicator size="large" color={COLORS.charcoal} style={{ paddingTop: 50 }} />
        )}
      </WhiteContainer>
    </Container>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: COLORS.green,
  },
  reminderText: {
    fontFamily: getFontFamily('AlegreyaSans', 400),
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.charcoalLight,
  },
});

const Container = styled(View)`
  background: ${COLORS.green};
  height: 100%;
`;

const Logo = styled(Image)`
  width: 100%;
  height: 310;
  margin-top: -40;
`;

const ScrollContainer = styled(ScrollView)`
  height: 100%;
`;

const WhiteContainer = styled(View)`
  background: ${COLORS.lightGray};
  height: 100%;
`;

const Info = styled(View)`
  padding: 23px 17px;
  background: ${COLORS.eggWhite};
`;

const Type = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 36px;
  line-height: 48px;
  margin-bottom: 16;
  color: ${COLORS.charcoal};
`;

const Description = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 16px;
  line-height: 24px;
  margin-bottom: 8px;
  color: ${COLORS.charcoal};
`;

const Row = styled(View)`
  flex-direction: row;
  margin-bottom: 8px;
`;

const InfoTitle = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoalLight};
  margin-right: 70;
  width: 100;
`;

const InfoValue = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoal};
`;

const TopInfo = styled(View)`
  flex-direction: row;
  background: ${COLORS.charcoal};
`;

const TimesUsed = styled(View)`
  width: 50%;
  padding-top: 16;
  padding-bottom: 16;
  align-items: center;
`;

const SavedWaste = styled(TimesUsed)``;

const TopInfoTitle = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 16px;
  line-height: 20px;
  color: ${COLORS.charcoalLight};
`;

const TimesUsedValue = styled(Text)`
  font-family: ${getFontFamily('WorkSans', 700)};
  font-size: 20px;
  line-height: 28px;
  color: ${COLORS.eggWhite};
`;

const SaveWasteValueTitle = styled(TimesUsedValue)`
  color: ${COLORS.green};
`;

const Divider = styled(View)`
  width: 1px;
  height: 48;
  position: absolute;
  background: ${COLORS.charcoalMedium};
  left: 50%;
  top: 16;
`;

const IndicatorContainer = styled(View)`
  border-bottom-width: 1px;
  border-top-width: 1px;
  border-bottom-color: ${COLORS.divider};
  border-top-color: ${COLORS.divider};
  padding-top: 16;
  padding-bottom: 16;
  margin-bottom: 24;
`;

const RentedFrom = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoal};
`;

const GreenContainer = styled(View)`
  background: ${COLORS.green};
  position: absolute;
  top: 0;
  height: 300;
  width: 100%;
`;
