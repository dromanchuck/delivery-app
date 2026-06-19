import React, { useCallback, useRef } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Portal } from 'react-native-paper';
import { useSelector } from 'react-redux';

import { selectProductCountAndSum, selectTipsAmount, selectTipsPercent } from 'core/selectors';
import { Tips } from 'organisms/Tips';
import { TipsField } from 'organisms/TipsField';
import { useMountState } from 'hooks';

interface IProps {
  isDelivery: boolean;
}

export const CartTipsField = ({ isDelivery }: IProps) => {
  const insets = useSafeAreaInsets();
  const tipsRef = useRef(null);
  const tipsPercent = useSelector(selectTipsPercent);
  const tipsAmount = useSelector(selectTipsAmount);
  const { currency, grossSum } = useSelector(selectProductCountAndSum);
  const isMounted = useMountState();

  const onPress = useCallback(() => {
    tipsRef?.current?.show();
  }, [tipsRef]);

  return (
    <>
      <TipsField
        currency={currency}
        grossSum={grossSum}
        hideDivider={!isDelivery}
        onPress={onPress}
        tipsAmount={tipsAmount}
        tipsPercent={tipsPercent}
        hideArrow={false}
      />
      {isMounted ? (
        <Portal>
          <Tips insets={insets} ref={tipsRef} />
        </Portal>
      ) : null}
    </>
  );
};
