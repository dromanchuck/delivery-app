import React from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

import { CartField } from 'molecules';
import { EIconsNames } from 'atoms';

import { isIOS } from 'services/PlatformService';
import { selectAddress, selectDefaultAddress } from 'core/selectors';
import { COLORS } from 'core/constants';

import { formatAddress } from 'helpers/cart';

const cartFieldStyle = { backgroundColor: isIOS ? COLORS.eggWhite : undefined };

const iconSize = {
  width: 24,
  height: 24,
};

interface IProps {
  highlightAddress: boolean;
  highlightAddressPhone: boolean;
  onPress: () => void;
}

export const AddressField = ({ highlightAddress, highlightAddressPhone, onPress }: IProps) => {
  const { t } = useTranslation('cart');
  const defaultAddress = useSelector(selectDefaultAddress);
  const cartAddress = useSelector(selectAddress);

  const address = cartAddress.firstName ? cartAddress : defaultAddress ? defaultAddress : cartAddress;

  const { firstName } = address;
  const { title: addressFieldTitle, subtitle: addressFieldSubtitle } = formatAddress(address);

  return (
    <>
      <CartField
        onPress={onPress}
        iconName={highlightAddress ? EIconsNames.borderMarkerRed : EIconsNames.borderMarker}
        style={cartFieldStyle}
        iconSize={iconSize}
        subtitleStyle={highlightAddress || highlightAddressPhone ? { color: COLORS.tabasco } : undefined}
        title={firstName ? addressFieldTitle : t('Add address')}
        subtitle={
          highlightAddress
            ? t('Please enter an address')
            : highlightAddressPhone
            ? t('Please enter a phone number')
            : firstName
            ? addressFieldSubtitle
            : t('Where should we deliver your order?')
        }
        hideDivider={true}
      />
    </>
  );
};
