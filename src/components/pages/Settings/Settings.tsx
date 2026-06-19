import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

import { View, Text, Switch, TouchableOpacity, StatusBar } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { useTranslation } from 'react-i18next';
import { StackNavigationProp } from '@react-navigation/stack';
import AsyncStorage from '@react-native-community/async-storage';
import PushNotification from 'react-native-push-notification';
import { Portal } from 'react-native-paper';

import { getFontFamily } from 'services/FontService';
import { checkNotification, notificationService } from 'services/NotificationService';
import { EIconsNames, Icon, FadeTransition } from 'atoms';
import { LanguageMenu } from 'organisms';
import { ScreenHeader } from 'molecules';
import { languagesSelector } from 'selectors';
import { startPush } from 'core/reducers';
import { changeLanguage, ILanguage } from 'core/reducers/LanguagesReducer';
import { stopPushApp } from 'core/reducers/AuthReducer';

import { useBottomSheet } from 'hooks';
import { COLORS } from 'core/constants';

interface IProps {
  navigation: StackNavigationProp<{}>;
  route?: any;
}

export const Settings = ({ navigation, route }: IProps) => {
  const { t } = useTranslation('settings');
  const dispatch = useDispatch();

  const [pushNotificationsToggle, setPushNotificationsToggle] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const bottomSheetOptions = useBottomSheet();

  const { languages, activeLanguage } = useSelector(languagesSelector);

  useEffect(() => {
    AsyncStorage.getItem('hasPushNotifications').then(value => {
      const enabled = JSON.parse(value || 'false');

      PushNotification.checkPermissions(permissions => {
        const allowed = permissions.alert;
        if (!allowed) {
          AsyncStorage.setItem('hasPushNotifications', String(false));
          setPushNotificationsToggle(false);
          setIsLoaded(true);
          return;
        }
        if (allowed) {
          setPushNotificationsToggle(route.params?.isPushOn ? route.params?.isPushOn : enabled);
          setIsLoaded(true);
        }
      });
    });
  }, [dispatch, route, setIsLoaded, setPushNotificationsToggle]);

  const onPressSendNotification = () => {
    checkNotification();
  };

  const onPressCancelNotification = () => {
    notificationService.cancelAllLocalNotification();
  };

  const toggleSendNotification = () => {
    pushNotificationsToggle ? onPressCancelNotification() : onPressSendNotification();
  };

  const togglePushNotifications = async () => {
    setPushNotificationsToggle(!pushNotificationsToggle);
    toggleSendNotification();

    AsyncStorage.setItem('hasPushNotifications', JSON.stringify(!pushNotificationsToggle));

    if (!pushNotificationsToggle) {
      dispatch(startPush());
    }

    if (pushNotificationsToggle) {
      dispatch(stopPushApp());
    }
  };

  const onChangeLanguage = (chosenLanguage: ILanguage) => {
    dispatch(changeLanguage(chosenLanguage));
  };

  return (
    <>
      <StatusBar barStyle="light-content" />
      <SettingsContainer>
        <ScreenHeader text={t('Settings')} onPress={navigation.goBack}>
          <Icon name={EIconsNames.arrow} width={24} height={24} />
        </ScreenHeader>
        <Content>
          {isLoaded ? (
            <SettingsRack>
              <Title>{t('Settings')}</Title>
              <Subtitle>{t('Update your settings')}</Subtitle>
              <SettingsLanguage onPress={bottomSheetOptions.show} activeOpacity={0.8}>
                <SettingsIconWrapper>
                  <Icon name={EIconsNames.lang} width={24} height={24} />
                </SettingsIconWrapper>
                <SettingsItem>
                  <SettingsInfo>
                    <SettingsName>{t('Language')}</SettingsName>
                    {Boolean(activeLanguage) && <SettingsText>{t(activeLanguage as string)}</SettingsText>}
                  </SettingsInfo>
                  <Icon color="#241F21" name={EIconsNames.rightArrowBlack} width={14} height={14} />
                </SettingsItem>
              </SettingsLanguage>
              <StyledFadeTransition>
                <SettingsPush>
                  <SettingsIconWrapper>
                    <Icon name={EIconsNames.ring} width={24} height={24} />
                  </SettingsIconWrapper>
                  <SettingsItem>
                    <SettingsInfo>
                      <SettingsName>{t('Push Notifications')}</SettingsName>
                      <SettingsText>{t('For daily update you will get it')}</SettingsText>
                    </SettingsInfo>
                    <Switch
                      value={pushNotificationsToggle}
                      onValueChange={togglePushNotifications}
                      trackColor={{ false: COLORS.charcoal, true: COLORS.tabasco }}
                      ios_backgroundColor={COLORS.charcoal}
                      thumbColor={COLORS.eggWhite}
                    />
                  </SettingsItem>
                </SettingsPush>
              </StyledFadeTransition>
            </SettingsRack>
          ) : null}
        </Content>
      </SettingsContainer>
      <Portal>
        <LanguageMenu
          languages={languages}
          onChangeLanguage={onChangeLanguage}
          bottomSheetOptions={bottomSheetOptions}
        />
      </Portal>
    </>
  );
};

const StyledFadeTransition = styled(FadeTransition)`
  width: 100%;
  flex: 1;
`;

const SettingsContainer = styled(View)`
  flex: 1;
`;

const SettingsRack = styled(View)`
  flex: 1;
`;

const Title = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-size: 36px;
  line-height: 48px;
  color: ${COLORS.charcoal};
  text-align: left;
  margin-top: 24px;
  padding-left: 16px;
`;

const Subtitle = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoal};
  text-align: left;
  padding-left: 16px;
`;

const SettingsItem = styled(View)`
  flex-direction: row;
  border-bottom-width: 1px;
  border-bottom-color: ${COLORS.divider};
  padding: 16px 17px 16px 0;
  margin-left: 16px;
  flex: 1;
  align-items: center;
  justify-content: space-between;
`;

const SettingsLanguage = styled(TouchableOpacity)`
  flex-direction: row;
  align-items: center;
  margin-left: 16px;
  margin-top: 30px;
`;

const SettingsPush = styled(View)`
  flex-direction: row;
  align-items: center;
  margin-left: 16px;
`;

const SettingsIconWrapper = styled(View)`
  width: 40px;
  height: 40px;
  border-radius: 40px;
  align-items: center;
  justify-content: center;
`;

const SettingsInfo = styled(View)``;

const SettingsName = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-size: 18px;
  line-height: 28px;
  color: ${COLORS.charcoal};
`;

const SettingsText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 14px;
  line-height: 20px;
  color: ${COLORS.charcoalLight};
`;

const Content = styled(View)`
  width: 100%;
  flex: 1;
`;
