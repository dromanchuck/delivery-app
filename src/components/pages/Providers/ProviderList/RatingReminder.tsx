import React, { useCallback } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/core';
import { useDispatch, useSelector } from 'react-redux';
import { widthPercentageToDP } from 'react-native-responsive-screen';

import { Button, Icon, EIconsNames } from 'atoms';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';
import { selectShowRatingReminder, selectOrdersToRate } from 'selectors';
import { toggleRatingReminder } from 'core';

export const RatingReminder = () => {
  const { t } = useTranslation('providersList');
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const showReminder = useSelector(selectShowRatingReminder);
  const providers = useSelector(selectOrdersToRate);

  const closeReminder = useCallback(() => {
    dispatch(toggleRatingReminder(false));
  }, [dispatch, toggleRatingReminder]);

  const rateNow = useCallback(() => {
    if (providers?.length === 1) {
      const [provider] = providers;

      navigation.navigate('RateOrder', {
        orderID: provider?.id,
        orderProducts: provider?.order_items,
        providerID: provider?.provider_id,
        providerLogo: provider?.provider_icon_url,
        providerName: provider?.provider_name,
        backgroundImage: provider?.backgroundImage,
      });
    } else if (providers?.length > 1) {
      navigation.navigate('Ratings');
    }
  }, [providers, navigation]);

  return showReminder && providers?.length > 0 ? (
    <Wrapper>
      <Inner>
        <IconWrapper name={EIconsNames.ratingsReminder} width={87} height={80} />
        <Message>{t('Did you like it? Please rate your last order')}</Message>
        <Close onPress={closeReminder} activeOpacity={0.8}>
          <Icon name={EIconsNames.close} width={16} height={16} />
        </Close>
      </Inner>
      <Btn text={t('Rate now')} onPress={rateNow} width={91.5} />
    </Wrapper>
  ) : null;
};

const Wrapper = styled(View)`
  width: ${widthPercentageToDP(91.5)};
  background: ${COLORS.tabasco};
  align-self: center;
  margin-bottom: 16;
`;

const Inner = styled(View)`
  flex-direction: row;
  padding: 16px 24px 16px 16px;
  align-items: center;
`;

const Btn = styled(Button)`
  align-self: center;
`;

const Message = styled(Text)`
  width: 167;
  font-size: 16px;
  line-height: 24px;
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  color: ${COLORS.eggWhite};
`;

const IconWrapper = styled(Icon)`
  margin-right: 16;
`;

const Close = styled(TouchableOpacity)`
  position: absolute;
  width: 50;
  height: 50;
  align-items: center;
  justify-content: center;
  right: 16;
`;
