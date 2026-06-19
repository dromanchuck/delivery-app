import React, { useRef } from 'react';
import { Portal } from 'react-native-paper';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

import { CartField } from 'molecules';
import { EIconsNames } from 'atoms';

import { isIOS } from 'services/PlatformService';
import { COLORS } from 'core/constants';
import { getProfile } from 'core/selectors';

interface IProps {
  highlightPhone: boolean;
  onPress: () => void;
}

const cartFieldStyle = { backgroundColor: isIOS ? COLORS.eggWhite : undefined };

const iconSize = {
  width: 24,
  height: 24,
};

export const PhoneField = ({ highlightPhone, onPress }: IProps) => {
  const { phone_number } = useSelector(getProfile);
  const { t } = useTranslation('cart');

  return (
    <CartField
      onPress={onPress}
      iconName={highlightPhone ? EIconsNames.phoneRed : EIconsNames.phoneBlack}
      style={cartFieldStyle}
      iconSize={iconSize}
      title={Boolean(phone_number?.length) ? phone_number : t('Leave a phone number')}
      hideDivider
      subtitle={highlightPhone ? t('Please enter a phone number') : t('The shop may call you if any questions')}
      subtitleStyle={highlightPhone ? { color: COLORS.tabasco } : undefined}
    />
  );
};
