import React, { memo, useState } from 'react';
import styled from 'styled-components';
import { StatusBar, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon, EIconsNames, Tabs } from 'atoms';
import { ScreenHeader } from 'molecules';
import { WINDOW_WIDTH } from 'services/PlatformService';

import { PaymentsList, IPaymentsListProps } from './PaymentsList';
import { ICouponsListProps, CouponsList } from './CouponsList';
import { COLORS } from 'core/constants';

interface IProps {
  paymentsListProps: IPaymentsListProps;
  couponsListProps: ICouponsListProps;
  isLoading: boolean;
  onClose: () => void;
  indexTab: number;
}

export const PaymentsScreen = memo(({ onClose, paymentsListProps, couponsListProps, indexTab }: IProps) => {
  const { t } = useTranslation('paymentsMethods');

  const [selectedIndex, setSelectedIndex] = useState(indexTab);
  const insets = useSafeAreaInsets();

  return (
    <PaymentsContainer style={{ paddingBottom: insets.bottom }}>
      <StatusBar barStyle={'light-content'} />
      <ScreenHeader text={t('Payments & Coupons')} onPress={onClose}>
        <Icon name={EIconsNames.arrow} width={24} height={24} />
      </ScreenHeader>
      <TabsWrapper>
        <Tabs
          buttons={[t('Payments'), t('Coupons')]}
          tabWidth={(WINDOW_WIDTH - 32) / 2}
          selectedIndex={selectedIndex}
          onChangeIndex={setSelectedIndex}
        />
      </TabsWrapper>
      <Content>
        {selectedIndex === 0 && <PaymentsList {...paymentsListProps} />}
        {selectedIndex === 1 && <CouponsList {...couponsListProps} />}
      </Content>
    </PaymentsContainer>
  );
});

const PaymentsContainer = styled(View)`
  height: 95%;
`;

const Content = styled(View)`
  align-items: center;
  height: 100%;
  width: ${WINDOW_WIDTH};
`;

const TabsWrapper = styled(View)`
  align-items: center;
  background: ${COLORS.charcoal};
`;
