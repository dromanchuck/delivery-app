import React, { useCallback } from 'react';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTranslation } from 'react-i18next';

import { ScreenHeader } from 'molecules';
import { EIconsNames, Icon } from 'atoms';
import { IOrder } from 'core';

interface IParams extends IOrder {
  id: number;
  isClose: boolean;
  fromPush?: boolean;
}

interface IProps {
  navigation: StackNavigationProp<{ OrderHistory: undefined; RouteMap: undefined }>;
  route: { params: IParams };
}

export const OrderStatus = ({
  route: {
    params: { isClose },
  },
  navigation,
}: IProps) => {
  const { t } = useTranslation('orderStatus');

  const iconSize = isClose ? { width: 12, height: 12 } : { width: 24, height: 24 };

  const goBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  return (
    <>
      <ScreenHeader text={t('Order Status')} onPress={goBack}>
        <Icon name={isClose ? EIconsNames.close : EIconsNames.arrow} {...iconSize} />
      </ScreenHeader>
    </>
  );
};
