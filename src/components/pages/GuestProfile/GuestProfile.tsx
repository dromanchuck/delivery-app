import React from 'react';
import styled from 'styled-components';
import { View, Text, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackNavigationProp } from '@react-navigation/stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { getFontFamily } from 'services/FontService';
import { MenuListRow } from 'molecules';
import { Icon, EIconsNames, Button, EButtonTheme } from 'atoms';

import { COLORS } from 'core/constants';
import { isIOS } from 'services/PlatformService';
import { useDarkStatusBar } from 'hooks';
import { RecommendBanner } from 'molecules/RecommendBanner';
import { selectRecommendationEnabled } from 'core/selectors';
import { useSelector } from 'react-redux';

interface IProps {
  navigation: StackNavigationProp<{
    HelpCenter: undefined;
    InformationScreen: undefined;
    TermsOfUse: undefined;
    Policy: undefined;
    Welcome: undefined;
    Dashboard: undefined;
  }>;
}

export const GuestProfile = ({ navigation }: IProps) => {
  const { t } = useTranslation('userMenu');
  const { top, bottom } = useSafeAreaInsets();

  const loginRegister = () => {
    navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] });
  };

  useDarkStatusBar();

  const recommendationEnabled = useSelector(selectRecommendationEnabled);

  return (
    <>
      {isIOS ? (
        <Background>
          <TopBackground />
          <BottomBackground />
        </Background>
      ) : null}
      <Container showsVerticalScrollIndicator={false} style={{ paddingBottom: bottom }}>
        <EditAccountContainer>
          <GuestInfoContainer style={{ marginTop: 20 + top }}>
            <Icon name={EIconsNames.guest} width={80} height={80} />
            <GuestName>{t('Signed in as guest, change?')}</GuestName>
          </GuestInfoContainer>
          <Button
            containerStyle={style.button}
            theme={EButtonTheme.red}
            onPress={loginRegister}
            text={t('Login / Register')}
            width={77}
          />
          <Separator />
          {recommendationEnabled ? (
            <>
              <RecommendBanner />
              <Separator />
            </>
          ) : null}
          <MenuListRow text={t('Dashboard')} onPress={() => navigation.navigate('Dashboard')}>
            <Icon name={EIconsNames.dashboardMenu} width={18} />
          </MenuListRow>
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
        </EditAccountContainer>
      </Container>
    </>
  );
};

const Container = styled(ScrollView)`
  flex: 1;
`;

const EditAccountContainer = styled(View)`
  ${isIOS ? `background-color: ${COLORS.eggWhite}` : ''};
  border-bottom-width: 1px;
  border-bottom-color: ${COLORS.divider};
  margin-bottom: 10px;
`;

const GuestInfoContainer = styled(View)`
  align-items: center;
`;

const GuestName = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  font-size: 24px;
  line-height: 36px;
  color: ${COLORS.charcoal};
  margin-top: 8px;
  margin-bottom: 20px;
`;

const Separator = styled(View)`
  border-bottom-width: 1px;
  border-bottom-color: ${COLORS.divider};
  border-top-width: 1px;
  border-top-color: ${COLORS.divider};
  height: 10px;
  background-color: ${COLORS.lightGray};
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

const style = {
  button: {
    width: undefined,
    marginHorizontal: 16,
    marginBottom: 24,
  },
};
