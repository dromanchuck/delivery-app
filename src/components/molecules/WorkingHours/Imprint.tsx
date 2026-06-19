import React from 'react';
import styled from 'styled-components';
import { View, Text, ScrollView, Linking, TouchableOpacity } from 'react-native';

import { getFontFamily } from 'services/FontService';
import { WINDOW_WIDTH } from 'services/PlatformService';
import { useTranslation } from 'react-i18next';
import { sendToEmail } from 'helpers';
import { COLORS } from 'core/constants';

export interface IImprint {
  name: string;
  company_name: string;
  court_city: string;
  legal_address: string;
  legal_postal_code: string;
  legal_city: string;
  legal_country: string;
  email: string;
  phone: string;
  website: string;
  terms_and_conditions_link: string;
  legal_information: string;
  commercial_registry_number: string;
  small_business: boolean;
  legal_address_2?: string;
  local_court: string;
  first_name_individual?: string;
  last_name_individual?: string;
  business_type: string;
  legal_email: string;
}

export const Imprint = ({
  name,
  company_name,
  court_city,
  legal_address,
  legal_postal_code,
  legal_city,
  legal_country,
  email,
  phone,
  website,
  terms_and_conditions_link,
  legal_information,
  small_business,
  local_court,
  commercial_registry_number,
  legal_address_2,
  first_name_individual,
  last_name_individual,
  business_type,
  legal_email,
}: IImprint) => {
  const { t } = useTranslation('imprint');

  const openSite = (url: string) => () => {
    Linking.openURL(url);
  };

  const makeCall = (phone: string) => () => {
    Linking.openURL(`tel:${phone}`);
  };

  return (
    <ScrollWrapper showsVerticalScrollIndicator={false}>
      <Container>
        <ImprintText>{t('handelt', { name })}</ImprintText>
        {business_type === 'COMPANY' && (
          <ImprintText>
            {`${company_name}${local_court ? ', ' + t(`handelsgericht`, { local_court }) : ''}`}{' '}
            {commercial_registry_number ? `${t(`Handelsregisternummer`)} ${commercial_registry_number}` : ''}
          </ImprintText>
        )}

        {business_type === 'INDIVIDUAL' && (
          <ImprintText>{`${first_name_individual} ${last_name_individual}`}</ImprintText>
        )}
        <EmptyView />
        <ImprintText>{legal_address}</ImprintText>
        {Boolean(legal_address_2) && <ImprintText>{legal_address_2}</ImprintText>}
        <ImprintText>
          {legal_postal_code} {legal_city}
        </ImprintText>
        <ImprintText>{legal_country}</ImprintText>
        <EmptyView />

        {Boolean(legal_email) && (
          <Row>
            <ImprintText>{t('E-Mail')}: </ImprintText>
            <TouchableOpacity onPress={() => sendToEmail(legal_email)}>
              <SpecialImprintText>{legal_email}</SpecialImprintText>
            </TouchableOpacity>
          </Row>
        )}

        {Boolean(phone) && (
          <Row>
            <ImprintText>{t('Phone')}: </ImprintText>
            <TouchableOpacity onPress={makeCall(phone)}>
              <SpecialImprintText>{phone}</SpecialImprintText>
            </TouchableOpacity>
          </Row>
        )}

        {Boolean(website) && (
          <Row>
            <ImprintText>{t('Website')}: </ImprintText>
            <TouchableOpacity onPress={openSite(website)}>
              <SpecialImprintText>{website}</SpecialImprintText>
            </TouchableOpacity>
          </Row>
        )}
        <EmptyView />
        {Boolean(terms_and_conditions_link) && (
          <Row>
            <ImprintText>{t('AGB')}: </ImprintText>
            <TouchableOpacity onPress={openSite(terms_and_conditions_link)}>
              <SpecialImprintText>{terms_and_conditions_link}</SpecialImprintText>
            </TouchableOpacity>
          </Row>
        )}
        <EmptyView />
        <ImprintText>{legal_information}</ImprintText>
        <EmptyView />
        {small_business && <ImprintText>{t('small_business')}</ImprintText>}
      </Container>
    </ScrollWrapper>
  );
};

const Container = styled(View)`
  width: 100%;
  align-self: center;
  margin-top: 24;
  margin-bottom: 20;
  padding-left: 16;
  padding-right: 16;
`;

const ImprintText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  color: ${COLORS.charcoalLight};
  font-size: 16px;
  line-height: 24px;
`;

const EmptyView = styled(View)`
  height: 20;
`;

const SpecialImprintText = styled(ImprintText)`
  color: ${COLORS.green};
`;

const Row = styled(View)`
  justify-content: flex-start;
  flex-direction: row;
`;

const ScrollWrapper = styled(ScrollView)`
  max-height: 400;
`;
