import React from 'react';
import styled from 'styled-components';

import { Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

interface IProps {
  providerName: string;
  address: string;
  zip: string;
  country: string;
  phone: string;
  email: string;
}

export const ShopDetails = ({ providerName, address, zip, country, phone, email }: IProps) => {
  const { t } = useTranslation('complaint');
  return (
    <Details>
      <DetailsTitle>{t('Shop contact details')}</DetailsTitle>
      {providerName ? <InfoText>{providerName}</InfoText> : null}
      {address ? <InfoText>{address}</InfoText> : null}
      {zip ? <InfoText>{zip}</InfoText> : null}
      {country ? <InfoText>{country}</InfoText> : null}
      {phone ? <InfoText>{phone}</InfoText> : null}
      {email ? <Email>{email}</Email> : null}
    </Details>
  );
};

const Details = styled(View)`
  align-items: flex-start;
  position: relative;
  margin-bottom: 20px;
  padding: 0 16px;
  width: 100%;
  min-height: 150;
  align-self: center;
  margin-top: 24;
`;

const DetailsTitle = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  color: ${COLORS.charcoal};
  font-size: 24px;
  line-height: 36px;
  margin-bottom: 4;
`;

const InfoText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoalLight};
`;

const Email = styled(InfoText)`
  color: ${COLORS.green};
`;
