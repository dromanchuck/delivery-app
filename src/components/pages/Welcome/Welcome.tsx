import React, { useCallback, useEffect } from 'react';
import styled from 'styled-components';

import { View, Text, TouchableWithoutFeedback, StatusBar } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTranslation } from 'react-i18next';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';
import { useIsFocused } from '@react-navigation/native';
import appleAuth from '@invertase/react-native-apple-authentication';
import i18next from 'i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { getFontFamily } from 'services/FontService';
import { SCREEN_WIDTH, SCREEN_HEIGHT, isIOS } from 'services/PlatformService';
import { Button, EIconsNames, Icon, SocialButton, EButtonTheme, Header } from 'atoms';

import {
  signInWithGoogleAction,
  signInWithAppleAction,
  signInWithFacebookAction,
  unauthorizeAction,
  updateAccountSuccess,
} from 'core/reducers';

import { COLORS } from 'core/constants';

interface IProps {
  navigation: StackNavigationProp<
    {
      EmailForm: { fromCart: boolean };
      TermsOfUse: undefined;
      Policy: undefined;
      ProvidersNavigator: undefined;
    },
    'EmailForm'
  >;
  route: { params?: { fromCart?: boolean } };
}

const LOGO_RATE = 240 / 296;
const LOGO_WIDTH = SCREEN_WIDTH * 0.79;
const LOGO_HEIGHT = SCREEN_WIDTH * LOGO_RATE * (SCREEN_HEIGHT < 846 ? 0.9 : 1);

export const Welcome = ({ navigation: { navigate }, navigation, route }: IProps) => {
  const { t } = useTranslation('welcome');
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const { bottom, top } = useSafeAreaInsets();
  const fromCart = route?.params?.fromCart || false;
  const appleIdAllowed = appleAuth && appleAuth.isSupported;

  useEffect(() => {
    if (isFocused) {
      dispatch(unauthorizeAction());

      dispatch(
        updateAccountSuccess({
          email: '',
          firstName: '',
          lastName: '',
          imageUrl: '',
          imageID: '',
          language: '',
          stripeId: '',
          referral_url: '',
        }),
      );
    }
  }, [isFocused]);

  const signInWithGoogle = () => {
    dispatch(signInWithGoogleAction({ fromCart }));
  };

  const signInWithApple = () => {
    dispatch(signInWithAppleAction({ fromCart }));
  };

  const fbLogin = () => {
    dispatch(signInWithFacebookAction({ fromCart }));
  };

  const onClosePress = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();

      return;
    }

    navigation.navigate('ProvidersNavigator');
  }, [navigation]);

  const emailLogin = useCallback(() => {
    navigate('EmailForm', { fromCart });
  }, [fromCart, navigate, navigation]);

  return (
    <WelcomeContainer>
      <StatusBar barStyle="light-content" />
      <TopBackground style={{ paddingTop: top }}>
        <Header onPress={onClosePress} text={t('Login / Sign up')} transparent>
          <Icon name={EIconsNames.close} width={12} height={12} />
        </Header>
        <WelcomeLogo>
          <Icon name={EIconsNames.julienneLogo} width={LOGO_WIDTH} height={LOGO_HEIGHT} />
          <IconText>{t('Create an account or sign in to use all the cool features')}</IconText>
        </WelcomeLogo>
      </TopBackground>
      <BottomBackground>
        <Wrapper>
          <Buttons>
            <Button onPress={emailLogin} text={t('Continue with Email')} theme={EButtonTheme.black} width={86} />
          </Buttons>
          <DividerContainer>
            <Divider />
            <DividerText>{t('or')}</DividerText>
            <Divider />
          </DividerContainer>
          <SocialButtonsContainer>
            {appleIdAllowed && (
              <SocialButtonWrapper>
                <SocialButton backgroundColor={'#fff'} width={56} height={56} onPress={signInWithApple}>
                  <Icon name={EIconsNames.Apple} width={23} height={26} />
                </SocialButton>
              </SocialButtonWrapper>
            )}
            <SocialButtonWrapper>
              <SocialButton backgroundColor={'#F8F8F8'} width={56} height={56} onPress={signInWithGoogle}>
                <Icon name={EIconsNames.Google} width={23} height={26} />
              </SocialButton>
            </SocialButtonWrapper>
            <SocialButtonWrapper>
              <SocialButton backgroundColor={'#395998'} width={56} height={56} onPress={fbLogin}>
                <Icon name={EIconsNames.Facebook} width={23} height={26} />
              </SocialButton>
            </SocialButtonWrapper>
          </SocialButtonsContainer>
          <Terms style={{ paddingBottom: bottom }}>
            {i18next.language === 'de' ? (
              <>
                <Row>
                  <TermsText fs={wp(3)}>{t('By proceeding, you agree to our ')}</TermsText>
                  <TouchableWithoutFeedback onPress={() => navigate('TermsOfUse')}>
                    <TermsLink fs={wp(3)}>{t('Terms of use')}</TermsLink>
                  </TouchableWithoutFeedback>
                </Row>
                <Row>
                  <TermsText fs={wp(3)}>{t('and confirm you have read our ')}</TermsText>
                  <TouchableWithoutFeedback onPress={() => navigate('Policy')}>
                    <Text>
                      <TermsLink fs={wp(3)}>{t('Privacy Policy')}</TermsLink>
                      <TermsText fs={wp(3)}> gelesen hast.</TermsText>
                    </Text>
                  </TouchableWithoutFeedback>
                </Row>
              </>
            ) : (
              <>
                <Row>
                  <TermsText fs={wp(3)}>{t('By proceeding, you agree to our ')}</TermsText>
                  <TouchableWithoutFeedback onPress={() => navigate('TermsOfUse')}>
                    <TermsLink fs={wp(3)}>{t('Terms of use')}</TermsLink>
                  </TouchableWithoutFeedback>
                </Row>
                <Row>
                  <TermsText fs={wp(3)}>{t('and confirm you have read our ')}</TermsText>
                  <TouchableWithoutFeedback onPress={() => navigate('Policy')}>
                    <TermsLink fs={wp(3)}>{t('Privacy Policy')}</TermsLink>
                  </TouchableWithoutFeedback>
                </Row>
              </>
            )}
          </Terms>
        </Wrapper>
      </BottomBackground>
    </WelcomeContainer>
  );
};

const WelcomeContainer = styled(View)`
  align-items: center;
  flex: 1;
`;

const WelcomeLogo = styled(View)`
  align-items: center;
  flex: 1;
`;

const TopBackground = styled(View)`
  background-color: ${COLORS.tabasco};
  flex: 0.68;
  width: ${wp(100)};
`;

const BottomBackground = styled(View)`
  flex: 0.32;
  width: ${wp(100)};
`;

const Buttons = styled(View)`
  margin-top: -24px;
  width: ${wp(100)};
  align-items: center;
`;

const Wrapper = styled(View)`
  align-items: center;
  flex: 1;
`;

const Terms = styled(View)`
  padding: 0 16px;
  align-items: center;
  position: absolute;
  bottom: ${isIOS ? '0px' : '15px'};
`;

const TermsText = styled(Text)<{ fs: number }>`
  font-family: ${getFontFamily('AlegreyaSans')};
  color: #252124;
  font-size: ${({ fs }) => fs};
  letter-spacing: -0.4px;
  line-height: ${hp(2.5)};
`;

const TermsLink = styled(Text)<{ fs: number }>`
  font-family: ${getFontFamily('AlegreyaSans')};
  color: #177c36;
  font-size: ${({ fs }) => fs};
  letter-spacing: -0.4px;
  line-height: ${hp(2.5)};
`;

const SocialButtonsContainer = styled(View)`
  width: 236px;
  flex-direction: row;
  justify-content: center;
`;

const SocialButtonWrapper = styled(View)`
  margin-left: 17;
  margin-right: 17;
  margin-bottom: ${hp(2)};
`;

const DividerContainer = styled(View)`
  flex-direction: row;
  align-items: center;
  margin-top: ${hp(2.9)};
  margin-bottom: ${hp(3.2)};
  margin-left: 16px;
  margin-right: 16px;
`;

const Divider = styled(View)`
  background-color: #d4cebd;
  height: 2px;
  flex: 1;
`;

const DividerText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: ${wp(3.4)};
  line-height: 24px;
  letter-spacing: 0.8px;
  color: #252124;
  padding: 0 16px;
`;

const Row = styled(View)`
  flex-direction: row;
  justify-content: flex-start;
`;

const IconText = styled(Text)`
  font-size: 24px;
  line-height: 32px;
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  text-align: center;
  padding-left: 40;
  padding-right: 40;
`;
