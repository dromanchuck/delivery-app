import React, { useCallback, useEffect } from 'react';
import { Portal } from 'react-native-paper';
import { View, ScrollView, Text, RefreshControl, StatusBar } from 'react-native';
import styled from 'styled-components';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import { QrCodeMenu } from 'organisms';
import { useBottomSheet } from 'hooks';
import { Button, Icon, EIconsNames, EButtonTheme, TouchableOpacity } from 'atoms';
import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';
import { VesselItem } from './VesselItem';
import { ScreenHeader } from 'molecules';
import { IState } from 'core/types';
import { VesselsInstruction } from './VesselsInstruction';
import { isIOS } from 'services/PlatformService';

import {
  selectVessels,
  selectedIsPaymentMethodAdded,
  selectSearchProviders,
  selectVesselIsRefreshing,
  selectIsGuest,
} from 'selectors';

import { getVessels, initProviders } from 'core';
import { SCREENS } from 'navigation';

interface IProps {
  navigation: any;
  route: { params: { fromPush?: boolean; isClose: boolean } };
}

export const Vessels = ({ navigation, route }: IProps) => {
  const { t } = useTranslation('vessels');
  const fromPush = route?.params?.fromPush;
  const isClose = route?.params?.isClose;

  const iconSize = isClose ? { width: 12, height: 12 } : { width: 24, height: 24 };

  const bottomSheetOptions = useBottomSheet();
  const { vessel_holder_id } = useSelector(({ auth }: IState) => auth);
  const isPaymentMethodAdded = useSelector(selectedIsPaymentMethodAdded);
  const vessels = useSelector(selectVessels);
  const { isLoading: isLoadingProviders } = useSelector(selectSearchProviders);
  const isGuestMode = useSelector(selectIsGuest);

  const dispatch = useDispatch();
  const isRefreshing = useSelector(selectVesselIsRefreshing);
  const { bottom } = useSafeAreaInsets();

  const onRefresh = useCallback(() => {
    dispatch(getVessels(true));
  }, [dispatch]);

  const onAddPaymentPress = useCallback(() => {
    navigation.navigate(SCREENS.PaymentsScreen);
  }, [navigation]);

  const goBackHandler = useCallback(() => {
    if (fromPush && isLoadingProviders) {
      dispatch(initProviders());
    }
    navigation.goBack();
  }, [fromPush, isLoadingProviders, navigation, dispatch]);

  useEffect(() => {
    if (!isGuestMode) {
      dispatch(getVessels());
    }
  }, [dispatch, isGuestMode]);

  const loginRegister = useCallback(() => {
    navigation.navigate(SCREENS.Welcome);
  }, [navigation]);

  const goToVesselsInfo = useCallback(() => {
    navigation.navigate(SCREENS.VesselsMoreInfo);
  }, [navigation]);

  const renderEmptyState = () => {
    return (
      <EmptyStateContainer isGuestMode={isGuestMode}>
        <Icon name={EIconsNames.vessel} width={123} height={91} />
        <EmptyStateTitle>{t(isGuestMode ? 'Reusable dishes title guest' : 'No dishes rented')}</EmptyStateTitle>
        <EmptyStateSubtitle>
          {t(
            isGuestMode
              ? 'Reusable dishes description guest'
              : 'You can simply rent reusable dishes in all participating shops and return it later to avoid any waste',
          )}
        </EmptyStateSubtitle>
        <MoreInfoBtn onPress={goToVesselsInfo}>
          <MoreInfoText>{t('Read more about reusable bowls')}</MoreInfoText>
        </MoreInfoBtn>
        {isGuestMode ? (
          <Button
            theme={EButtonTheme.red}
            containerStyle={styles.loginButton}
            text={t('LOGIN / REGISTER')}
            onPress={loginRegister}
          />
        ) : null}
      </EmptyStateContainer>
    );
  };

  const renderContent = () => {
    return (
      <ContentContainer>
        <ContentTitle>{t('Currently rented')}</ContentTitle>
        <ContentSubtitle>{t('These dishes are currently rented by you')}</ContentSubtitle>
        {vessels.map(vessel => (
          <VesselItem {...vessel} />
        ))}
      </ContentContainer>
    );
  };

  return (
    <>
      <StatusBar barStyle="light-content" />
      {isIOS ? (
        <Background>
          <TopBackground />
          <BottomBackground isGuestMode={isGuestMode} />
        </Background>
      ) : null}
      <ScreenHeader text={t('My reusable dishes')} onPress={goBackHandler}>
        <Icon name={isClose ? EIconsNames.close : EIconsNames.arrow} {...iconSize} />
      </ScreenHeader>

      <ScrollWrapper
        contentContainerStyle={isIOS ? { backgroundColor: COLORS.eggWhite } : undefined}
        alwaysBounceVertical={false}
        refreshControl={
          <RefreshControl
            onRefresh={onRefresh}
            refreshing={isRefreshing}
            tintColor={COLORS.charcoalMedium}
            progressBackgroundColor={COLORS.charcoalMedium}
          />
        }>
        {vessels?.length ? renderContent() : renderEmptyState()}

        <VesselsInstruction />
        <MapButtonContainer isGuestMode={isGuestMode}>
          {isGuestMode ? null : (
            <Button
              height={48}
              theme={EButtonTheme.black}
              containerStyle={styles.button}
              onPress={() => {
                navigation.navigate('SearchMap');
              }}
              text={t('SHOW MAP')}
            />
          )}
        </MapButtonContainer>
      </ScrollWrapper>

      {isGuestMode ? null : (
        <>
          <ButtonContainer offset={bottom}>
            <Button
              height={48}
              theme={EButtonTheme.red}
              containerStyle={styles.button}
              onPress={bottomSheetOptions.show}
              text={t('Your QR Code')}>
              <Icon style={styles.buttonIcon} color={COLORS.eggWhite} name={EIconsNames.QR} width={24} height={24} />
            </Button>
          </ButtonContainer>

          <Portal>
            <QrCodeMenu
              code={vessel_holder_id}
              url={vessel_holder_id}
              bottomOffset={bottom}
              bottomSheetOptions={bottomSheetOptions}
              isPaymentMethodAdded={isPaymentMethodAdded}
              onAddPaymentPress={onAddPaymentPress}
            />
          </Portal>
        </>
      )}
    </>
  );
};

const HeaderContainer = styled(View)`
  width: 100%;
`;

const EmptyStateContainer = styled(View)<{ isGuestMode?: boolean }>`
  align-items: center;
  padding: 60px 0;
  ${({ isGuestMode }) => (isGuestMode ? 'padding: 60px 0 25px 0' : '')};
`;

const EmptyStateTitle = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-size: 24px;
  font-weight: 500;
  line-height: 48px;
  color: ${COLORS.charcoal};
  margin-top: 32px;
`;

const EmptyStateSubtitle = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-size: 16px;
  line-height: 24px;
  font-weight: 400;
  color: ${COLORS.charcoalLight};
  text-align: center;
  padding: 0 48px;
`;

const ButtonContainer = styled(View)<{ offset: number }>`
  background-color: ${COLORS.charcoal};
  padding: 24px 16px ${({ offset }) => offset + 24}px;
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
`;

const styles = {
  button: {
    width: undefined,
  },
  loginButton: {
    marginTop: 30,
  },
  buttonIcon: {
    marginRight: 8,
  },
};

const TopBackground = styled(View)`
  background-color: ${COLORS.eggWhite};
  flex: 1;
`;

const BottomBackground = styled(View)<{ isGuestMode?: boolean }>`
  background-color: ${({ isGuestMode }) => (isGuestMode ? COLORS.divider : COLORS.charcoal)};
  flex: 1;
`;

const Background = styled(View)`
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
`;

const ContentContainer = styled(View)``;

const ContentTitle = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-size: 36px;
  font-weight: 500;
  line-height: 48px;
  color: ${COLORS.charcoal};
  margin-top: 24px;
  padding: 0 16px;
`;

const ContentSubtitle = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-size: 16px;
  line-height: 24px;
  font-weight: 400;
  color: ${COLORS.charcoal};
  margin-top: 4px;
  padding: 0 16px;
`;

const MapButtonContainer = styled(View)<{ isGuestMode?: boolean }>`
  border-top-width: 1px;
  border-top-color: ${COLORS.beige};
  background-color: ${COLORS.divider};
  ${({ isGuestMode }) => (isGuestMode ? '' : `padding: ${isIOS ? '24px 16px 154px' : '24px 16px 120px'};`)}
`;

const ScrollWrapper = styled(ScrollView)``;

const MoreInfoBtn = styled(TouchableOpacity)``;

const MoreInfoText = styled(Text)`
  font-size: 16px;
  line-height: 24px;
  text-align: center;
  color: ${COLORS.green};
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  padding-top: 8px;
`;
