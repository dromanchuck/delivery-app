import React, { memo, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import styled from 'styled-components';
import { Portal } from 'react-native-paper';
import { useIsFocused } from '@react-navigation/core';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import { Button, EButtonTheme, Icon, EIconsNames } from 'atoms';
import { COLORS } from 'core/constants';
import { useBottomSheet } from 'hooks';
import { getFontFamily } from 'services/FontService';
import { changeComment } from 'core';
import { selectCartComment } from 'core/selectors';

import { AddCommentMenu } from '../AddCommentMenu';

export const CartComment = memo(() => {
  const bottomSheetOptions = useBottomSheet();
  const isFocused = useIsFocused();
  const { t } = useTranslation('cart');
  const dispatch = useDispatch();
  const comment = useSelector(selectCartComment);

  const onChangeComment = useCallback(
    nextComment => {
      dispatch(changeComment(nextComment));
    },
    [dispatch],
  );

  return (
    <Container>
      {comment ? (
        <>
          <CommentTitleContainer>
            <Title>{t('Order comment')}</Title>
            <TouchableOpacity activeOpacity={0.8} onPress={bottomSheetOptions.show}>
              <Icon name={EIconsNames.edit} width={14} height={14} />
            </TouchableOpacity>
          </CommentTitleContainer>
          <CommentText>{comment}</CommentText>
        </>
      ) : (
        <CommentButton onPress={bottomSheetOptions.show} />
      )}
      {isFocused ? (
        <Portal>
          <AddCommentMenu
            commentValue={comment}
            onChangeComment={onChangeComment}
            bottomSheetOptions={bottomSheetOptions}
          />
        </Portal>
      ) : null}
    </Container>
  );
});

const CommentButton = ({ onPress }: { onPress: () => void }) => {
  const { t } = useTranslation('cart');

  return (
    <Button containerStyle={styles.button} onPress={onPress} text={t('Add comment')} theme={EButtonTheme.border} />
  );
};

const Container = styled(View)`
  justify-content: center;
  border-bottom-width: 1;
  border-bottom-color: ${COLORS.divider};
  padding: 15px 17px;
`;

const CommentTitleContainer = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

const Title = styled(Text)`
  font-size: 18px;
  line-height: 28px;
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  color: ${COLORS.charcoal};
`;

const CommentText = styled(Text)`
  font-size: 14px;
  line-height: 20px;
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  color: ${COLORS.charcoal};
  padding-right: 30px;
`;

const styles = StyleSheet.create({
  button: {
    width: undefined,
  },
});

const BtnContainer = styled(View)`
  border-color: #241f21;
  border-width: 2;
`;
