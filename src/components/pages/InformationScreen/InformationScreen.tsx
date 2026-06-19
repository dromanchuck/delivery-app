import React from 'react';
import styled from 'styled-components';

import { View, Text, StatusBar, TouchableOpacity, Linking, ScrollView } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTranslation } from 'react-i18next';
import { getVersion } from 'react-native-device-info';

import { ScreenHeader } from 'molecules';
import { EIconsNames, Icon } from 'atoms';
import { useOnceCallback } from 'hooks';
import { getFontFamily } from 'services/FontService';
import { sendToEmail } from 'helpers';
import { COLORS } from 'core/constants';

interface IProps {
  navigation: StackNavigationProp<{}>;
}

export const InformationScreen = ({ navigation }: IProps) => {
  const { t } = useTranslation('userMenu');

  const goBackHandler = useOnceCallback(navigation.goBack);

  const makeCall = async (phone: string) => {
    Linking.openURL(`tel:${phone}`);
  };

  return (
    <>
      <StatusBar barStyle="light-content" />
      <InformationScreenContainer>
        <ScreenHeader text={t('Legal Info')} onPress={goBackHandler} transparent>
          <Icon name={EIconsNames.arrow} width={24} height={24} />
        </ScreenHeader>
        <ScrollWrapper>
          <Wrapper>
            <AppVersionCard>
              <Version>
                <VersionText>
                  {t('Version')} {getVersion()}
                </VersionText>
              </Version>
              <Heading>{t('Imprint')}</Heading>
              <Block>
                <CustomText>delivery-app Technology GmbH</CustomText>
                <CustomText>Albert-Granderath-Str. 8</CustomText>
                <CustomText>47877 Willich</CustomText>
              </Block>
              <View>
                <CustomText>{t('Registered office')}: Düsseldorf</CustomText>
                <CustomText>{t('Jurisdiction')}: Düsseldorf, HRB 89478</CustomText>
                <CustomText>{t('Managing Directors')}: Eugen Beizerov, Maxim Beizerov, Dr. Rolf Reinecke</CustomText>
              </View>
              <Contact>{t('Contact')}</Contact>
              <Block>
                <Row>
                  <CustomText>{t('Email')}: </CustomText>
                  <TouchableOpacity onPress={() => sendToEmail('office@julienne.com')}>
                    <Email>office@julienne.com</Email>
                  </TouchableOpacity>
                </Row>
                <Row>
                  <CustomText>{t('Phone')}: </CustomText>
                  <TouchableOpacity onPress={() => makeCall('+49 800 7777-747')}>
                    <CustomText>+49 800 7777-747</CustomText>
                  </TouchableOpacity>
                </Row>
              </Block>
            </AppVersionCard>
          </Wrapper>
        </ScrollWrapper>
      </InformationScreenContainer>
    </>
  );
};

const InformationScreenContainer = styled(View)``;

const Contact = styled(Text)`
  font-size: 24px;
  line-height: 36px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  color: ${COLORS.charcoal};
  margin-bottom: 4px;
  margin-top: 32;
`;

const Wrapper = styled(View)`
  align-items: center;
  justify-content: center;
`;

const AppVersionCard = styled(View)`
  justify-content: center;
  width: 100%;
  padding: 24px 16px;
`;

const VersionText = styled(Text)`
  color: ${COLORS.charcoalLight};
  font-size: 16px;
  line-height: 24px;
  margin-bottom: 0;
`;

const CustomText = styled(Text)`
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoal};
  font-family: ${getFontFamily('AlegreyaSans', 500)};
`;

const Email = styled(CustomText)`
  color: ${COLORS.green};
`;

const Heading = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 36px;
  line-height: 48px;
  color: ${COLORS.charcoal};
  margin-bottom: 16px;
`;

const Version = styled(View)`
  padding-bottom: 20px;
`;

const Block = styled(View)`
  padding-bottom: 20px;
`;

const Row = styled(View)`
  justify-content: flex-start;
  flex-direction: row;
`;

const ScrollWrapper = styled(ScrollView)`
  z-index: 1;
  height: 100%;
`;
