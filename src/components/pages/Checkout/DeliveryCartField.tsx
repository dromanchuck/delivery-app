import React, { useCallback, useRef } from 'react';
import styled from 'styled-components';
import { View, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';

import { CartField } from 'molecules';
import { changeReceiveType } from 'core';
import { Icon, EIconsNames } from 'atoms';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';
import { ReceiveOrder } from 'organisms';
import { selectCartProviders, selectCartReceiveType, selectProductCountAndSum } from 'core/selectors';
import { ReceiveType } from 'core/types';
import { Portal } from 'react-native-paper';
import { useMountState } from 'hooks';

export const DeliveryCartField = () => {
  const { t } = useTranslation('cart');
  const receiveType = useSelector(selectCartReceiveType);
  const provider = useSelector(selectCartProviders);
  const { currency } = useSelector(selectProductCountAndSum);
  const isMounted = useMountState();

  const delivery_settings = provider?.delivery_settings;
  const dine_in_settings = provider?.dine_in_settings;

  const ref = useRef(null);
  const dispatch = useDispatch();

  const setDeliveryType = useCallback(
    (receiveType: ReceiveType) => {
      ref?.current?.hide();

      requestAnimationFrame(() => dispatch(changeReceiveType(receiveType)));
    },
    [dispatch, changeReceiveType, ref],
  );

  const icons = {
    [ReceiveType.delivery]: EIconsNames.deliveryWhite,
    [ReceiveType.pickUp]: EIconsNames.pickedUpWhite,
    [ReceiveType.dineIn]: EIconsNames.dineInWhite,
  };

  return provider.has_delivery || provider.has_dine_in ? (
    <>
      <CartField
        style={{ backgroundColor: COLORS.charcoal }}
        onPress={() => ref?.current?.show()}
        title={t('How')}
        iconName={icons[receiveType]}
        titleStyle={{ color: COLORS.eggWhite }}
        iconSize={{ width: 24, height: 24 }}
        dividerColor={COLORS.charcoalMedium}
        rightChild={
          <RightBlock>
            <View>
              <ReceiveTypeText>{t(receiveType)}</ReceiveTypeText>
            </View>
            <ArrowWrapper>
              <Icon name={EIconsNames.rightArrow} width={8} height={14} />
            </ArrowWrapper>
          </RightBlock>
        }
      />
      {isMounted ? (
        <Portal>
          <ReceiveOrder
            ref={ref}
            onPressOk={setDeliveryType}
            pickUpText={t('pickupText')}
            delivery_settings={delivery_settings}
            currency={currency}
            receiveType={receiveType}
            dine_in_settings={dine_in_settings}
          />
        </Portal>
      ) : null}
    </>
  ) : null;
};

const RightBlock = styled(View)`
  flex-direction: row;
`;

const ArrowWrapper = styled(View)`
  align-items: center;
  justify-content: center;
  margin-left: 26;
`;

const ReceiveTypeText = styled(Text)`
  font-size: 18px;
  line-height: 28px;
  font-family: ${getFontFamily('WorkSans')};
  color: ${COLORS.eggWhite};
  text-transform: uppercase;
`;
