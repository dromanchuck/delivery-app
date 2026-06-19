import React, { ReactNode, useCallback, forwardRef, useImperativeHandle } from 'react';
import styled from 'styled-components';
import { StyleSheet, Text, View } from 'react-native';
import BottomSheet from 'reanimated-bottom-sheet';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity } from 'react-native-gesture-handler';

import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';
import { useBottomSheet } from 'hooks';

import { renderContentCommon, IContent } from './CartBottomSheetContent';
import { BottomSheetHeader } from '..';

interface IProps extends IContent {
  cardHeight: number;
  length: number;
  children: ReactNode;
  title: string;
  buttonText?: string;
  addNewItem?: () => void;
  onClose: () => void;
}

const calculateSnapPoints = (length: number, cardHeight: number) => {
  if (length >= 5) {
    return [-125, cardHeight * 4 + 100];
  }

  return [-125, cardHeight * length + 100];
};

export const CartBottomSheet = forwardRef(
  ({ children, cardHeight, length, title, buttonText, addNewItem, onClose }: IProps, ref) => {
    const { t } = useTranslation('common');
    const { background, show, hide, callbackNode, ref: bottomSheetRef } = useBottomSheet();

    useImperativeHandle(ref, () => ({
      show,
      hide,
    }));

    const renderHeader = useCallback(() => {
      return (
        <BottomSheetHeader
          text={title}
          onPress={hide}
          rightButton={
            buttonText ? (
              <TouchableOpacity onPress={addNewItem}>
                <ButtonText>{buttonText}</ButtonText>
              </TouchableOpacity>
            ) : null
          }
        />
      );
    }, [onClose, title, t, addNewItem, buttonText]);

    return (
      <>
        {background}
        <BottomSheet
          ref={bottomSheetRef}
          callbackNode={callbackNode}
          renderHeader={renderHeader}
          renderContent={renderContentCommon({ children })}
          snapPoints={calculateSnapPoints(length, cardHeight)}
          initialSnap={0}
          onCloseStart={onClose}
          enabledInnerScrolling={true}
          enabledContentGestureInteraction={false}
        />
      </>
    );
  },
);

const styles = StyleSheet.create({
  containerStyle: { backgroundColor: COLORS.eggWhite },
  titleStyle: { color: COLORS.charcoal },
});

const Border = styled(View)`
  border-bottom-width: 1;
  border-bottom-color: ${COLORS.divider};
  background: ${COLORS.eggWhite};
`;

const CancelButton = styled(Text)`
  color: ${COLORS.charcoalMedium};
  font-size: 18px;
  line-height: 28px;
  font-family: ${getFontFamily('AlegreyaSans', 400)};
`;

const DragIndicator = styled(View)`
  background-color: ${COLORS.divider};
  width: 34;
  height: 4;
  border-radius: 2;
  align-self: center;
  margin-top: 8;
`;

const ButtonText = styled(Text)`
  font-size: 18px;
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  color: ${COLORS.tabasco};
`;
