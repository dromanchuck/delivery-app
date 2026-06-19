import React, { memo } from 'react';
import styled from 'styled-components';
import { Text, View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { CheckBox, CheckBoxType, TouchableOpacity } from 'atoms';
import { ModificationContent } from './ModificationContent';
import { ModificationCounter } from './ModificationCounter';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';
import { SCREEN_WIDTH } from 'services/PlatformService';

interface IProps {
  title: string;
  description: string;
  type: CheckBoxType;
  available: boolean;
  isIncrementDisabled: boolean;
  canPickSameItems: boolean;
  isCart: boolean;
  productId: number;
  isLast?: boolean;
  price?: number;
  currency?: string;
  extra_id: number;
  extraGroupName: string;
  checked: boolean;
  count: number;
  increment: () => void;
  decrement: () => void;
  onPress: (checked: boolean) => void;
}

export const Modification = memo(
  ({
    title,
    description,
    type,
    price,
    currency,
    isLast,
    available,
    isIncrementDisabled,
    canPickSameItems,
    checked,
    count,
    onPress,
    increment,
    decrement,
  }: IProps) => {
    const { t } = useTranslation('extras');
    const onPressHandler = available ? () => onPress(checked) : () => {};

    return (
      <Wrapper
        onPress={type === CheckBoxType.radio ? onPressHandler : canPickSameItems ? () => {} : onPressHandler}
        activeOpacity={1}>
        {type === CheckBoxType.check && canPickSameItems ? (
          <CheckWrapper>
            <CounterContainer>
              <View>
                <ModificationCounter
                  incrementScore={increment}
                  decrementScore={decrement}
                  quantity={count || 0}
                  isIncrementDisabled={isIncrementDisabled}
                />
              </View>
            </CounterContainer>
            <InnerWrapper isLast={isLast}>
              <ModificationContent
                title={title}
                description={description}
                price={price}
                currency={currency}
                fullWidth={count === 0}
              />
            </InnerWrapper>
          </CheckWrapper>
        ) : (
          <CheckBox checked={checked} type={type} onPress={onPressHandler} style={{ marginLeft: 0 }}>
            <InnerWrapper isLast={isLast}>
              <ModificationContent title={title} description={description} price={price} currency={currency} />
            </InnerWrapper>
          </CheckBox>
        )}
        {!available && (
          <>
            <DisabledWrapper />
            <NotAvailableWrapper>
              <NotAvailableText>{t('Not available')}</NotAvailableText>
            </NotAvailableWrapper>
          </>
        )}
      </Wrapper>
    );
  },
);

interface IWrapper {
  isLast?: boolean;
}

const Wrapper = styled(TouchableOpacity)`
  width: 100%;
  padding-left: 20;
  margin-bottom: -1;
`;

const InnerWrapper = styled(View)<IWrapper>`
  padding: 12px 0;
  position: relative;
  width: 100%;
`;

const CheckWrapper = styled(View)`
  flex-direction: row;
`;

const CounterContainer = styled(View)`
  align-items: center;
  justify-content: center;
  align-self: center;
`;

const DisabledWrapper = styled(View)`
  position: absolute;
  width: ${SCREEN_WIDTH};
  height: 100%;
  background: ${COLORS.eggWhite};
  opacity: 0.6;
`;

const NotAvailableWrapper = styled(View)`
  position: absolute;
  bottom: 13;
  right: 16;
  background: ${COLORS.charcoalLight};
  padding: 4px 12px;
`;

const NotAvailableText = styled(Text)`
  font-size: 12px;
  font-family: ${getFontFamily('WorkSans')};
  color: ${COLORS.eggWhite};
  font-size: 12px;
  line-height: 16px;
  text-transform: uppercase;
`;
