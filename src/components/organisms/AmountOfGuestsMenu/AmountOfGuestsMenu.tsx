import React, { useCallback, forwardRef, useImperativeHandle, useState, useEffect } from 'react';
import styled from 'styled-components';
import { View } from 'react-native';
import BottomSheet from 'reanimated-bottom-sheet';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import { BottomSheetHeader } from 'molecules';
import { COLORS } from 'core/constants';
import { useBottomSheet } from 'hooks';
import { Button, EButtonTheme, Picker } from 'atoms';
import { selectAmountOfGuests } from 'core/selectors';
import { changeGuestsAmount } from 'core/reducers/CartReducer';

const values = new Array(99).fill(1).map((_item, index) => String(index + 1));

export const AmountOfGuestsMenu = forwardRef((_props, ref) => {
  const { t } = useTranslation('cart');
  const { background, show, hide, callbackNode, ref: bottomSheetRef } = useBottomSheet();
  const defaultAmountOfGuests = useSelector(selectAmountOfGuests);
  const defaultAmountIndex = defaultAmountOfGuests - 1;

  const dispatch = useDispatch();
  const [selectedItem, setSelectedItem] = useState(defaultAmountIndex);

  const onPressOk = useCallback(() => {
    requestAnimationFrame(() => dispatch(changeGuestsAmount(selectedItem + 1)));
    hide();
  }, [dispatch, selectedItem, hide]);

  useEffect(() => {
    setSelectedItem(defaultAmountIndex);
  }, [defaultAmountOfGuests]);

  useImperativeHandle(ref, () => ({
    show,
    hide,
  }));

  const onCloseEnd = useCallback(() => {
    setSelectedItem(defaultAmountIndex);
  }, [defaultAmountIndex, setSelectedItem]);

  const renderHeader = useCallback(() => {
    return <BottomSheetHeader onPress={hide} text={t('Amount of guests')} isDark />;
  }, [t, hide]);

  const renderContent = useCallback(() => {
    return (
      <Container>
        <Picker
          values={values}
          onValueChange={(value: number) => setSelectedItem(value)}
          selectedValue={selectedItem}
        />
        <Button text={t('ok')} onPress={onPressOk} theme={EButtonTheme.red} />
      </Container>
    );
  }, [setSelectedItem, selectedItem]);

  return (
    <>
      {background}
      <BottomSheet
        ref={bottomSheetRef}
        callbackNode={callbackNode}
        renderHeader={renderHeader}
        renderContent={renderContent}
        snapPoints={[0, 384]}
        initialSnap={0}
        enabledInnerScrolling={true}
        onCloseEnd={onCloseEnd}
      />
    </>
  );
});

const Container = styled(View)`
  width: 100%;
  height: 100%;
  background: ${COLORS.charcoal};
  align-items: center;
`;
