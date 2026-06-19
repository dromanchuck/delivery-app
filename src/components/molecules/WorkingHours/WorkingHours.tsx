import React, { useState } from 'react';
import Modal from 'react-native-modal';
import styled from 'styled-components';
import { View, Text, TouchableOpacity } from 'react-native';
import { widthPercentageToDP } from 'react-native-responsive-screen';
import { useTranslation } from 'react-i18next';

import { IWorkingHours, ICoordinates } from 'core';
import { getFontFamily } from 'services/FontService';
import { SCREEN_WIDTH, WINDOW_WIDTH } from 'services/PlatformService';
import { Icon, EIconsNames, Tabs, StatusProviderContainer as StatusProvider } from 'atoms';
import { IWorkingHoursCurrentInfo, IInfoStopAcceptingOrders } from 'core/types';
import { WorkingHoursList } from './WorkingHoursList';
import { Imprint, IImprint } from './Imprint';
import { COLORS } from 'core/constants';

interface IProps extends IImprint {
  isVisible: boolean;
  workingHours: IWorkingHours[];
  address: string;
  name: string;
  onClose: () => void;
  city: string;
  locationName: string;
  provider_on_map_url: string;
  workingHoursCurrentInfo: IWorkingHoursCurrentInfo;
  time_zone: string;
  phone: string;
  providerIconUrl: string;
  coordinates: ICoordinates;
  isOfflineTerminal: boolean;
  infoStopAcceptingOrders: IInfoStopAcceptingOrders;
  company_name: string;
  terms_and_conditions_link: string;
  local_court: string;
  working_hours: IWorkingHours[];
  first_name_individual?: string;
  last_name_individual?: string;
  business_type: string;
  legal_email: string;
  shop_phone: string;
}

export const WorkingHours = ({
  isVisible,
  workingHours,
  name,
  onClose,
  city,
  legal_information,
  commercial_registry_number,
  workingHoursCurrentInfo,
  phone,
  time_zone,
  company_name,
  legal_city,
  court_city,
  legal_address,
  legal_postal_code,
  legal_country,
  email,
  website,
  terms_and_conditions_link,
  small_business,
  providerIconUrl,
  coordinates,
  address,
  local_court,
  legal_address_2,
  isOfflineTerminal,
  infoStopAcceptingOrders,
  working_hours,
  first_name_individual,
  last_name_individual,
  business_type,
  legal_email,
  shop_phone,
}: IProps) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const sortedWorkingHours = [...workingHours.slice(1, 7), workingHours[0]];
  const { t } = useTranslation('workingHours');

  return (
    <Modal
      isVisible={isVisible}
      coverScreen={true}
      useNativeDriver={true}
      hideModalContentWhileAnimating={true}
      onBackdropPress={onClose}
      backdropColor={COLORS.backgroundModal}>
      <Wrapper>
        <Info>
          <Name>{name}</Name>
          <Close onPress={onClose}>
            <Icon name={EIconsNames.close} width={8} height={8} />
          </Close>
          <StatusProvider
            workingHoursCurrentInfo={workingHoursCurrentInfo}
            time_zone={time_zone}
            isOfflineTerminal={isOfflineTerminal}
            infoStopAcceptingOrders={infoStopAcceptingOrders}
            workingHours={working_hours}
          />
          <TabsWrapper>
            <Tabs
              buttons={[t('Work hours'), t('Imprint')]}
              selectedIndex={selectedIndex}
              onChangeIndex={setSelectedIndex}
              tabWidth={(WINDOW_WIDTH - 70) / 2}
            />
          </TabsWrapper>
        </Info>

        <Container>
          {selectedIndex === 0 && (
            <WorkingHoursList
              workingHours={sortedWorkingHours}
              address={address}
              phone={shop_phone}
              providerIconUrl={providerIconUrl}
              coordinates={coordinates}
              name={name}
              onClose={onClose}
            />
          )}
          {selectedIndex === 1 && (
            <Imprint
              name={name}
              legal_information={legal_information}
              commercial_registry_number={commercial_registry_number}
              phone={phone}
              company_name={company_name}
              legal_city={legal_city || city}
              court_city={court_city}
              legal_address={legal_address}
              legal_postal_code={legal_postal_code}
              legal_country={legal_country}
              email={email}
              website={website}
              terms_and_conditions_link={terms_and_conditions_link}
              small_business={small_business}
              legal_address_2={legal_address_2}
              local_court={local_court}
              first_name_individual={first_name_individual}
              last_name_individual={last_name_individual}
              business_type={business_type}
              legal_email={legal_email}
            />
          )}
        </Container>
      </Wrapper>
    </Modal>
  );
};

const Wrapper = styled(View)`
  width: ${SCREEN_WIDTH - 32};
  align-self: center;
  z-index: 100;
`;

const Name = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  width: 260;
  font-size: 24px;
  line-height: 36px;
  color: ${COLORS.eggWhite};
  padding-bottom: 8;
`;

const Close = styled(TouchableOpacity)`
  position: absolute;
  background: ${COLORS.charcoalMedium};
  width: 20;
  height: 20;
  border-radius: 21;
  right: 16;
  top: 18;
  justify-content: center;
  align-items: center;
`;

const Info = styled(View)`
  padding-top: 20;
  padding-left: ${widthPercentageToDP(5)};
  padding-right: ${widthPercentageToDP(5)};
  background: ${COLORS.charcoal};
`;

const Container = styled(View)`
  z-index: 1;
  background: ${COLORS.eggWhite};
`;

const TabsWrapper = styled(View)`
  border-top-width: 1;
  border-top-color: ${COLORS.charcoalMedium};
  align-items: center;
  margin-top: 16;
`;
