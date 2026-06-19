import React, { memo } from 'react';

import { NotificationModal } from 'molecules/NotificationModal';
import { useTranslation } from 'react-i18next';

import { EIconsNames } from 'atoms/Icon';

interface IProps {
  isVisible: boolean;
}

export const RatedOrderSuccessModal = memo(
  ({ isVisible }: IProps) => {
    const { t } = useTranslation('rateOrderSuccessModal');
    return (
      <NotificationModal
        isVisible={isVisible}
        title={t('Thank you')}
        icon={EIconsNames.orderSuccess}
        titleColor={'#fff'}
        textColor={'#fff'}
        backgroundColor={'#419D3E'}
      />
    );
  },
  (prevProps, nextProps) => prevProps.isVisible === nextProps.isVisible,
);
