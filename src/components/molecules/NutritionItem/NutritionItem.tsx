import React, { memo, ComponentProps, useMemo } from 'react';
import { Text, View, Animated } from 'react-native';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';

import { CircleProgress, ListItem } from 'atoms';

import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

import { NutritionSubItem } from '../NutritionSubItem';

interface IProps extends ComponentProps<typeof ListItem> {
  title: string;
  subtitle: string;
  portion: number;
  isLast?: boolean;
  subItems?: Array<{ name: string; value?: number; daily_rate?: number; portion: number }>;
}

export const NutritionItem = memo(({ title, subtitle, subItems, portion, ...restProps }: IProps) => {
  const isCollapsible = Boolean(subItems && subItems.length > 0);
  const { t } = useTranslation('productDetailes');
  const animatedValue = useMemo(() => new Animated.Value(portion / 100), []);

  return (
    <ListItem
      {...restProps}
      isCollapsible={isCollapsible}
      title={title}
      subtitle={
        <SubtitleContiner>
          <Subtitle>{subtitle}</Subtitle>
          <Dot />
          <Subtitle>{portion + '%'}</Subtitle>
        </SubtitleContiner>
      }
      leftElement={<CircleProgress animatedValue={animatedValue} />}>
      <View>
        {subItems
          ? subItems.map((item, index) => (
              <NutritionSubItem
                key={item.name}
                isLast={index === subItems.length - 1}
                title={item.name}
                subtitle={String(item.value || item.daily_rate || 0) + t('g')}
                portion={item.portion}
              />
            ))
          : null}
      </View>
    </ListItem>
  );
});
const Dot = styled(View)`
  width: 4px;
  height: 4px;
  background-color: ${COLORS.eggWhite};
  margin: 0 8px;
  border-radius: 4px;
`;

const SubtitleContiner = styled(View)`
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
`;

const Subtitle = styled(Text)`
  color: ${COLORS.eggWhite};
  font-size: 16px;
  line-height: 20px;
  font-family: ${getFontFamily('AlegreyaSans', 700)};
`;
