import React, { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { Linking, View, Text } from 'react-native';
import styled from 'styled-components';
import { widthPercentageToDP } from 'react-native-responsive-screen';

import { getFontFamily } from 'services/FontService';
import { Icon, EIconsNames, TouchableOpacity } from 'atoms';
import { COLORS } from 'core/constants';

export const StripeHint = () => {
  const { t } = useTranslation('stripeHint');

  const goToStripe = useCallback(() => {
    Linking.openURL('https://stripe.com');
  }, []);

  return (
    <Wrapper>
      <IconWrapper>
        <Icon name={EIconsNames.stripeLock} width={16} height={16} />
      </IconWrapper>
      <View>
        <HintText>{t('firstPart')}</HintText>
        <SecondRow>
          <HintText>{t('secondPart')}</HintText>
          <TouchableOpacity onPress={goToStripe} activeOpacity={0.8}>
            <StripeLink> Stripe</StripeLink>
          </TouchableOpacity>
          <HintText>{t('thirdPart')}</HintText>
        </SecondRow>
        <HintText>{t('fourthPart')}</HintText>
      </View>
    </Wrapper>
  );
};

const HintText = styled(Text)`
  color: ${COLORS.charcoalLight};
  font-family: ${getFontFamily('AlegreyaSans')};
  font-size: 14px;
  line-height: 20px;
`;

const Wrapper = styled(View)`
  flex-direction: row;
  padding-right: 16;
  padding-left: 16;
  margin-top: 32;
`;

const IconWrapper = styled(View)`
  margin-right: 8;
`;

const SecondRow = styled(View)`
  flex-direction: row;
`;

const StripeLink = styled(HintText)`
  color: ${COLORS.green};
`;
