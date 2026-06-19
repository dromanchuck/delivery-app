import React from 'react';

import { Counter, ICounter } from 'atoms/Counter';
import { COLORS } from 'core/constants';

export const ModificationCounter = (props: ICounter) => {
  const { quantity, isIncrementDisabled } = props;
  const isZero = quantity === 0;

  return (
    <Counter
      {...props}
      rightButtonStyle={{
        padding: 8,
        backgroundColor: isZero || isIncrementDisabled ? COLORS.eggWhite : COLORS.tabasco,
        borderColor: isZero || isIncrementDisabled ? COLORS.charcoal : COLORS.tabasco,
      }}
      leftButtonStyle={{
        padding: 8,
        backgroundColor: isZero ? COLORS.eggWhite : COLORS.tabasco,
        borderColor: isZero ? COLORS.charcoal : COLORS.tabasco,
      }}
      containerStyle={{ width: !isZero ? 96 : 32, marginRight: 16 }}
      rightIconWhite={!isZero && !isIncrementDisabled}
      leftIconWhite={!isZero}
      countStyle={{ color: COLORS.charcoal, fontSize: 14, lineHeight: 20 }}
    />
  );
};
