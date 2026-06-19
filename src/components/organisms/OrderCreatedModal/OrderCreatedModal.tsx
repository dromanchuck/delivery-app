import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

import { NotificationModal } from 'molecules';
import { selectCreateOrderStatus } from 'core/selectors';
import { EIconsNames } from 'atoms/Icon';

export const OrderCreatedModal = () => {
  const { t } = useTranslation('orderCreatedModal');
  const { success } = useSelector(selectCreateOrderStatus);
  const dispatch = useDispatch();
  const [isSuccessOrder, setIsSuccessOrder] = useState(false);

  useEffect(() => {
    if (success) {
      setIsSuccessOrder(true);

      setTimeout(() => {
        setIsSuccessOrder(false);
      }, 2500);
    }
  }, [success, dispatch, setIsSuccessOrder]);

  return (
    <NotificationModal
      isVisible={isSuccessOrder}
      title={t('You place the order successfully')}
      text={''}
      icon={EIconsNames.orderSuccess}
      titleColor={'#fff'}
      textColor={'#fff'}
      backgroundColor={'#419D3E'}
    />
  );
};
