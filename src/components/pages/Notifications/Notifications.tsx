import React, { useCallback, useEffect } from 'react';
import styled from 'styled-components';
import { View, Text, StatusBar } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackNavigationProp } from '@react-navigation/stack';
import { useDispatch, useSelector } from 'react-redux';

import { ScreenHeader } from 'molecules';
import { FadeTransition, Icon, EIconsNames } from 'atoms';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';
import { NotificationRow } from './NotificationRow';
import { toggleNotificationItem } from 'core/reducers';
import { getNotificationsSettings, IState } from 'core';

interface IProps {
  navigation: StackNavigationProp<{ Policy: undefined }>;
}

export const Notifications = ({ navigation }: IProps) => {
  const { t } = useTranslation('notificationsCenter');
  const dispatch = useDispatch();
  const { newsLetters, systemEmails } = useSelector(({ notifications }: IState) => notifications);

  useEffect(() => {
    dispatch(getNotificationsSettings());
  }, [dispatch]);

  const goToPrivacyPolicy = useCallback(() => {
    navigation.navigate('Policy');
  }, [navigation]);

  const onToggleNotification = useCallback(
    (key: string) => (value: boolean) => {
      dispatch(toggleNotificationItem({ key, value }));
    },
    [dispatch],
  );

  return (
    <>
      <StatusBar barStyle="light-content" />
      <ScreenHeader text={t('Notifications')} onPress={navigation.goBack}>
        <Icon name={EIconsNames.arrow} width={24} height={24} />
      </ScreenHeader>
      <Content>
        <Title>{t('Notifications')}</Title>
        <Description>
          {t('Manage, which notifications we should send you via email')}{' '}
          <Link onPress={goToPrivacyPolicy}>{t('Privacy Policy')}</Link>
        </Description>
        {systemEmails !== undefined ? (
          <FadeTransition>
            <FirstNotificationTitle>{t('System Emails')}</FirstNotificationTitle>
            <NotificationRow
              title={t('System Emails')}
              subtitle={t('Invoices, password reset and smiliar')}
              isActive={systemEmails}
              disabled={true}
            />
          </FadeTransition>
        ) : null}
        {newsLetters !== undefined ? (
          <FadeTransition>
            <NotificationTitle>{t('Newsletter')}</NotificationTitle>
            <NotificationRow
              title={t('Newsletter')}
              subtitle={t('Exciting News and Updates')}
              isActive={newsLetters}
              onChange={onToggleNotification('newsLetters')}
            />
          </FadeTransition>
        ) : null}
      </Content>
    </>
  );
};

const Content = styled(View)`
  height: 100%;
  padding-left: 16;
`;

const Title = styled(Text)`
  font-size: 36px;
  line-height: 48px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  margin-top: 24;
  margin-bottom: 4;
  color: ${COLORS.charcoal};
`;

const Description = styled(Text)`
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoal};
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  margin-bottom: 24;
  padding-right: 16;
`;

const NotificationTitle = styled(Text)`
  font-size: 16px;
  line-height: 20px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  text-transform: uppercase;
  color: ${COLORS.charcoalLight};
  margin-top: 24;
`;

const FirstNotificationTitle = styled(NotificationTitle)`
  margin-top: 0;
`;

const Link = styled(Description)`
  color: ${COLORS.green};
`;
