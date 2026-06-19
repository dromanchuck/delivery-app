import React, { useCallback } from 'react';
import WebView from 'react-native-webview';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/core';
import { Button, StatusBar } from 'react-native';

import { acceptPayPalPayment } from 'core';
import { ScreenHeader } from 'molecules';
import { COLORS } from 'core/constants';
import { useTranslation } from 'react-i18next';

interface IProps {
  route: { params: { id: string } };
}

export const PayPalAcceptPayment = ({
  route: {
    params: { id },
  },
}: IProps) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { t } = useTranslation('common');

  const goBackHandler = useCallback(() => {
    navigation.goBack();

    requestAnimationFrame(() => dispatch(acceptPayPalPayment(false)));
  }, [navigation]);

  return (
    <>
      <ScreenHeader style={{ backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: COLORS.divider }}>
        <Button title={t('Close')} onPress={goBackHandler} />
      </ScreenHeader>
      <StatusBar barStyle={'dark-content'} />
      <WebView
        source={{ uri: `https://www.sandbox.paypal.com/checkoutnow?token=${id}` }}
        onNavigationStateChange={event => {
          if (event.url.includes('PayerID')) {
            navigation.goBack();

            requestAnimationFrame(() => dispatch(acceptPayPalPayment(true)));

            return;
          }

          if (event.url.includes('julienne')) {
            navigation.goBack();

            requestAnimationFrame(() => dispatch(acceptPayPalPayment(false)));

            return;
          }
        }}
      />
    </>
  );
};
