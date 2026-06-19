import React from 'react';
import styled from 'styled-components';
import { View, Text, TouchableOpacity, Alert, Linking, Share, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackNavigationProp } from '@react-navigation/stack';
import { useSelector, useDispatch } from 'react-redux';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Config from 'react-native-config';

import { getFontFamily } from 'services/FontService';
import { MenuListRow } from 'molecules';
import { Avatar, Icon, EIconsNames } from 'atoms';
import { getProfile, hasUnreadMessagesSelector, selectRecommendationEnabled } from 'selectors';
import { unauthorizeAction, logOutAction } from 'core';

import { COLORS } from 'core/constants';
import { isIOS } from 'services/PlatformService';
import { RecommendBanner } from 'molecules/RecommendBanner';
import { useDarkStatusBar } from 'hooks';

interface IProps {
  navigation: StackNavigationProp<{
    EditAccount: undefined;
    Dashboard: undefined;
    Messages: undefined;
    OrderHistory: undefined;
    Favorites: undefined;
    RecommendProviderMain: undefined;
    Settings: undefined;
    HelpCenter: undefined;
    InformationScreen: undefined;
    TermsOfUse: undefined;
    Policy: undefined;
    Welcome: undefined;
    PaymentsScreen: { selectedIndex: number };
    Ratings: undefined;
    Vessels: undefined;
  }>;
}

export const UserProfile = ({ navigation }: IProps) => {
  const { t } = useTranslation('userMenu');
  const hasUnreadMessages = useSelector(hasUnreadMessagesSelector);
  const recommendationEnabled = useSelector(selectRecommendationEnabled);
  const { top } = useSafeAreaInsets();
  const dispatch = useDispatch();

  const { firstName, lastName, imageUrl } = useSelector(getProfile);

  const openStore = () => {
    if (isIOS) {
      Linking.openURL('https://apps.apple.com/app/id1508184665').catch(() =>
        Alert.alert('Please check for the App Store'),
      );
      return;
    }
    Linking.openURL(`market://details?id=${Config.GOOGLE_PACKAGE_NAME}`).catch(() =>
      Alert.alert('Please check for the Google Play'),
    );
  };

  const shareApp = async () => {
    try {
      await Share.share({
        message: t('shareApp', { email: Config.EMAIL_GET_APP }),
      });
    } catch (error) {
      Alert.alert(error.message);
    }
  };

  const logOut = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Welcome' }],
    });

    requestAnimationFrame(() => {
      dispatch(unauthorizeAction());
      dispatch(logOutAction());
    });
  };

  useDarkStatusBar();

  return (
    <>
      {isIOS ? (
        <Background>
          <TopBackground />
          <BottomBackground />
        </Background>
      ) : null}

      <Container showsVerticalScrollIndicator={false}>
        <EditAccountContainer>
          <UserInfoContainer style={{ marginTop: 20 + top }}>
            <Avatar imageUrl={imageUrl} firstName={firstName} lastName={lastName} size={80} />
            <UserInitials>
              <UserNameWrapper>
                <UserFirstName>
                  {firstName} {lastName}
                </UserFirstName>
              </UserNameWrapper>
              <ChangePhotoLink activeOpacity={0.6} onPress={() => navigation.navigate('EditAccount')}>
                <ChangePhotoText>{t('Edit Account')}</ChangePhotoText>
              </ChangePhotoLink>
            </UserInitials>
          </UserInfoContainer>
          <MenuListRow withSeparator={false} text={t('My Dashboard')} onPress={() => navigation.navigate('Dashboard')}>
            <Icon name={EIconsNames.dashboardMenu} color={COLORS.charcoal} width={22} />
          </MenuListRow>
          <Separator />
          {recommendationEnabled ? (
            <>
              <RecommendBanner />
              <Separator />
            </>
          ) : null}

          <MenuListRow text={t('Messages')} onPress={() => navigation.navigate('Messages')}>
            <Icon name={EIconsNames.message} width={22} />
            {hasUnreadMessages && <Indicator />}
          </MenuListRow>
          <MenuListRow text={t('My reusable dishes')} onPress={() => navigation.navigate('Vessels')}>
            <Icon name={EIconsNames.vesselsDrawer} width={22} />
          </MenuListRow>
          <MenuListRow text={t('Order history')} onPress={() => navigation.navigate('OrderHistory')}>
            <Icon name={EIconsNames.cart} width={22} />
          </MenuListRow>
          <MenuListRow
            text={t('Favorites')}
            onPress={() => {
              navigation.navigate('Favorites');
            }}>
            <Icon name={EIconsNames.heart} width={22} />
          </MenuListRow>
          <MenuListRow
            text={t('Payment methods')}
            onPress={() => navigation.navigate('PaymentsScreen', { selectedIndex: 0 })}>
            <Icon name={EIconsNames.payment} width={22} />
          </MenuListRow>
          <MenuListRow text={t('Coupons')} onPress={() => navigation.navigate('PaymentsScreen', { selectedIndex: 1 })}>
            <Icon name={EIconsNames.coupon} width={22} />
          </MenuListRow>
          <MenuListRow
            withSeparator={false}
            text={t('Ratings')}
            onPress={() => {
              navigation.navigate('Ratings');
            }}>
            <Icon name={EIconsNames.ratings} width={22} />
          </MenuListRow>
          <Separator />
          {recommendationEnabled ? (
            <MenuListRow text={t('Recommend a shop')} onPress={() => navigation.navigate('RecommendProviderMain')}>
              <Icon name={EIconsNames.recommend} width={22} />
            </MenuListRow>
          ) : null}
          <MenuListRow text={isIOS ? t('Rate us in the App Store') : t('Rate us on Google Play')} onPress={openStore}>
            <Icon name={EIconsNames.rateUs} width={22} />
          </MenuListRow>
          <MenuListRow text={t('Tell a friend')} onPress={shareApp}>
            <Icon name={EIconsNames.tellFriend} width={22} />
          </MenuListRow>
          <MenuListRow withSeparator={false} text={t('Settings')} onPress={() => navigation.navigate('Settings')}>
            <Icon name={EIconsNames.gear} width={22} />
          </MenuListRow>
          <Separator />
          <MenuListRow text={t('Help-Center')} onPress={() => navigation.navigate('HelpCenter')}>
            <Icon name={EIconsNames.faq} width={22} />
          </MenuListRow>
          <MenuListRow text={t('Legal Info')} onPress={() => navigation.navigate('InformationScreen')}>
            <Icon name={EIconsNames.imprint} width={22} />
          </MenuListRow>
          <MenuListRow text={t('Terms & Conditions')} onPress={() => navigation.navigate('TermsOfUse')}>
            <Icon name={EIconsNames.termsAndConditions} width={22} />
          </MenuListRow>
          <MenuListRow withSeparator={false} text={t('Privacy Policy')} onPress={() => navigation.navigate('Policy')}>
            <Icon name={EIconsNames.privacyPolicy} width={22} />
          </MenuListRow>
          <Separator />
          <MenuListRow
            withSeparator={false}
            chevron={false}
            color={COLORS.tabasco}
            text={t('Sign out')}
            onPress={logOut}>
            <Icon name={EIconsNames.logout} width={22} height={22} />
          </MenuListRow>
        </EditAccountContainer>
      </Container>
      {isIOS ? <TopView style={{ height: top }} /> : null}
    </>
  );
};

const Container = styled(ScrollView)`
  flex: 1;
`;

const EditAccountContainer = styled(View)`
  ${isIOS ? `background-color: ${COLORS.eggWhite};` : ''}
  border-bottom-width: 1px;
  border-bottom-color: ${COLORS.divider};
  margin-bottom: 10px;
`;

const UserInfoContainer = styled(View)`
  align-items: center;
  margin-top: 20px;
  padding: 0 16px 20px;
`;

const UserInitials = styled(View)`
  margin-top: 8px;
  align-items: center;
`;

const UserNameWrapper = styled(View)`
  flex-direction: row;
  flex-wrap: wrap;
  width: 100%;
`;

const UserFirstName = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  font-size: 24px;
  line-height: 36px;
  color: ${COLORS.charcoal};
`;

const ChangePhotoLink = styled(TouchableOpacity)``;

const ChangePhotoText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.tabasco};
`;

const Separator = styled(View)`
  border-bottom-width: 1px;
  border-bottom-color: ${COLORS.divider};
  border-top-width: 1px;
  border-top-color: ${COLORS.divider};
  height: 10px;
  background-color: ${COLORS.lightGray};
`;

const Indicator = styled(View)`
  background: #faae2b;
  width: 10px;
  height: 10px;
  border-radius: 10px;
  border: 2px solid ${COLORS.eggWhite};
  position: absolute;
  left: 17px;
  top: -2px;
`;

const TopBackground = styled(View)`
  background-color: ${COLORS.eggWhite};
  flex: 1;
`;

const BottomBackground = styled(View)`
  background-color: ${COLORS.lightGray};
  flex: 1;
`;

const Background = styled(View)`
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  flex: 1;
  right: 0;
`;

const TopView = styled(View)`
  position: absolute;
  top: 0;
  background: ${COLORS.eggWhite};
  width: 100%;
`;
