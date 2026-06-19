import React, { ReactNode } from 'react';
import { View } from 'react-native';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import Animated from 'react-native-reanimated';

import { COLORS } from 'core/constants';
import { Header } from 'atoms';
import { getFontFamily } from 'services/FontService';

interface IProps {
  text: string;
  onPress: () => void;
  hideBorder?: boolean;
  isDark?: boolean;
  opacity?: Animated.Node<number>;
  rightButton?: ReactNode;
  hideDragIndicator?: boolean;
}

export const BottomSheetHeader = ({
  onPress,
  text,
  isDark = false,
  hideBorder = false,
  opacity,
  rightButton,
  hideDragIndicator = false,
}: IProps) => {
  const { t: tCommon } = useTranslation('common');

  return (
    <Border isDark={isDark} hideBorder={hideBorder}>
      {hideDragIndicator ? null : <DragIndicator />}
      <Header
        onPress={onPress}
        text={text}
        rightButton={rightButton}
        transparent
        titleStyle={{ color: isDark ? COLORS.eggWhite : COLORS.charcoal }}>
        <CancelButton style={{ opacity }}>{tCommon('Cancel')}</CancelButton>
      </Header>
    </Border>
  );
};

const Border = styled(View)<{ isDark: boolean; hideBorder: boolean }>`
  border-bottom-width: ${({ hideBorder }) => (hideBorder ? 0 : 1)};
  border-bottom-color: ${({ isDark }) => (isDark ? COLORS.charcoalMedium : COLORS.divider)};
  background: ${({ isDark }) => (isDark ? COLORS.charcoal : COLORS.eggWhite)};
  margin-top: -1px;
`;

const DragIndicator = styled(View)`
  background-color: ${COLORS.divider};
  width: 34;
  height: 4;
  border-radius: 2;
  align-self: center;
  margin-top: 8;
`;

const CancelButton = styled(Animated.Text)`
  color: ${COLORS.charcoalMedium};
  font-size: 18px;
  line-height: 28px;
  font-family: ${getFontFamily('AlegreyaSans', 400)};
`;
