import React, { ReactNode } from 'react';
import { StyleProp, Text, TextStyle, View, ViewProps, ViewStyle } from 'react-native';
import styled from 'styled-components';

import { CircularProgress } from 'atoms';
import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';
import { useTranslation } from 'react-i18next';

interface IProps {
  indicator?: number;
  daysRemaining?: number;
  isDark?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  status?: 'RENTED' | 'LOST';
  topChild?: ReactNode;
}

export const ReminderCircle = ({
  indicator = 0,
  daysRemaining = 0,
  isDark = false,
  style,
  status = 'RENTED',
  textStyle,
  topChild,
}: IProps) => {
  const { t } = useTranslation('reminderCircle');

  return (
    <RemainingContainer style={style}>
      {daysRemaining >= 0 && status === 'RENTED' && (
        <>
          <CircleContainer style={{ borderColor: isDark ? COLORS.charcoalLight : COLORS.charcoal }}>
            <CircularProgress
              value={indicator < 0 ? 0 : indicator}
              size={18}
              backgroundColor={isDark ? COLORS.charcoal : COLORS.eggWhite}
              foregroundColor={COLORS.tabasco}
            />
          </CircleContainer>
          <View>
            {topChild}
            <RemainingText style={[{ color: isDark ? COLORS.eggWhite : COLORS.charcoal }, textStyle]}>
              {daysRemaining > 1 || daysRemaining === 0
                ? t('days remaining', { days: daysRemaining })
                : t('one day remaining')}
            </RemainingText>
          </View>
        </>
      )}
      {status === 'LOST' && (
        <>
          <CircleContainer style={{ borderColor: isDark ? COLORS.charcoalLight : COLORS.charcoal }}>
            <CircularProgress
              value={1}
              size={18}
              backgroundColor={isDark ? COLORS.charcoal : COLORS.eggWhite}
              foregroundColor={COLORS.tabasco}
            />
          </CircleContainer>
          <View>
            {topChild}
            <RemainingText style={[{ color: isDark ? COLORS.eggWhite : COLORS.charcoal }, textStyle]}>
              {t('not returned')}
            </RemainingText>
          </View>
        </>
      )}
    </RemainingContainer>
  );
};

const RemainingContainer = styled(View)`
  flex-direction: row;
  align-items: center;
`;

const CircleContainer = styled(View)`
  width: 25px;
  height: 25px;
  border-radius: 25px;
  border-width: 2px;
  justify-content: center;
  align-items: center;
  margin-right: 12px;
`;

const RemainingText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-weight: 500;
  font-size: 16px;
  line-height: 16px;
  color: ${COLORS.charcoal};
`;
