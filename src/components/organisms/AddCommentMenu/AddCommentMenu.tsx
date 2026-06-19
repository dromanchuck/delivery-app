import React, { useCallback, useState, useRef, memo } from 'react';
import styled from 'styled-components';

import { View, Text, StyleSheet, Keyboard, TextInput } from 'react-native';
import { useTranslation } from 'react-i18next';
import BottomSheet from 'reanimated-bottom-sheet';

import { getFontFamily } from 'services/FontService';

import { Input, Button, EButtonTheme, FollowKeyboardElement } from 'atoms';
import { useBottomSheet, useRemotePromise } from 'hooks';
import { COLORS } from 'core/constants';
import { BottomSheetHeader } from 'molecules';

interface IProps {
  commentValue: string;
  bottomSheetOptions: ReturnType<typeof useBottomSheet>;
  onChangeComment: (comment: string) => void;
}

export const AddCommentMenu = memo(({ commentValue, onChangeComment, bottomSheetOptions }: IProps) => {
  const { t } = useTranslation('cart');

  const inputRef = useRef<TextInput>(null);
  const [value, setValue] = useState(() => commentValue);

  const [TransitionEnd, resolve] = useRemotePromise();
  const { hide, background, callbackNode, ref } = bottomSheetOptions;

  const onAddCommentPress = useCallback(async () => {
    hide();
    await TransitionEnd();
    onChangeComment(value);
  }, [value, hide, onChangeComment]);

  const renderContent = () => {
    return (
      <AddCommentMenuContainer>
        <InputContainer>
          <Input
            ref={inputRef}
            value={value}
            label={t('Your order comment')}
            onChangeHandler={setValue}
            labelColor={COLORS.charcoalLight}
            activeLabelColor={COLORS.charcoalLight}
            inputColor={COLORS.charcoal}
            borderColor={COLORS.charcoal}
            multiline={true}
            maxLength={200}
          />
        </InputContainer>
        <SymbolsCountWrapper>
          <SymbolsCount>{value.length}/200</SymbolsCount>
        </SymbolsCountWrapper>
        <Button
          containerStyle={styles.button}
          text={t('AddCommentMenu')}
          onPress={onAddCommentPress}
          theme={EButtonTheme.red}
        />
      </AddCommentMenuContainer>
    );
  };

  return (
    <StyledFollowKeyboardElement>
      {background}
      <BottomSheet
        callbackNode={callbackNode}
        renderHeader={() => <BottomSheetHeader onPress={hide} text={t('Comment')} />}
        renderContent={renderContent}
        snapPoints={[-20, 310]}
        ref={ref}
        initialSnap={0}
        onOpenStart={() => {
          inputRef.current?.focus();
          setValue(commentValue);
        }}
        onCloseStart={Keyboard.dismiss}
        onCloseEnd={resolve}
      />
    </StyledFollowKeyboardElement>
  );
});

const AddCommentMenuContainer = styled(View)`
  background-color: #eee8d8;
  padding: 12px 0;
  height: 100%;
`;

const StyledFollowKeyboardElement = styled(FollowKeyboardElement)`
  flex: 1;
`;

const InputContainer = styled(View)`
  margin-top: 24px;
  padding: 0 16px;
  max-height: 100px;
`;

const styles = StyleSheet.create({
  button: { width: undefined, marginHorizontal: 16, marginTop: 24 },
});

const SymbolsCountWrapper = styled(View)`
  margin-top: 8px;
  align-items: flex-end;
  padding: 0 16px;
`;

const SymbolsCount = styled(Text)`
  font-size: 14px;
  line-height: 20px;
  color: ${COLORS.grey};
  font-family: ${getFontFamily('AlegreyaSans', 400)};
`;
