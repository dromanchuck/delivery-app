import React, { memo } from 'react';
import { View, Text } from 'react-native';
import { Icon, EIconsNames } from 'atoms';
import styled from 'styled-components';
import { getFontFamily } from 'services/FontService';
import { useTranslation } from 'react-i18next';

import { NutritionItem } from 'core/selectors';
import { COLORS } from 'core/constants';
interface IProps {
  caloriesValue: number;
  nutritions: NutritionItem[];
  state: { [key: string]: number };
}

export const NutritionSettingsHeader = memo(({ caloriesValue, nutritions, state }: IProps) => {
  const nutritionsSize = nutritions.length;
  const { t } = useTranslation('nutritionsSettings');

  const renderItem = (item: NutritionItem, index: number) => {
    const isLast = index === nutritionsSize - 1;
    return (
      <ItemBox key={item.id}>
        <Item>
          <ItemValue>
            {state[item.id]}
            <ItemUnits>{t('g')}</ItemUnits>
          </ItemValue>
          <ItemName numberOfLines={1} ellipsizeMode="middle">
            {item.name}
          </ItemName>
        </Item>
        {isLast ? null : <Divider />}
      </ItemBox>
    );
  };

  return (
    <Container>
      <Icon name={EIconsNames.nutritionHeaderBg} width="100%" height={248} />
      <Content>
        <MainItem>
          <IconContainer>
            <Icon color={COLORS.tabasco} name={EIconsNames.calories} width={14.5} height={21.3} />
          </IconContainer>
          <MainItemValue>
            {caloriesValue}
            <MainItemUnits> {t('kCal')}</MainItemUnits>
          </MainItemValue>
          <MainItemName>{t('Calories')}</MainItemName>
        </MainItem>
        <ItemsContainer>{nutritions.map(renderItem)}</ItemsContainer>
      </Content>
    </Container>
  );
});

const Container = styled(View)`
  height: 248px;
  background-color: ${COLORS.tabasco};
  padding-top: 16px;
`;

const Content = styled(View)`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  align-items: center;
  padding: 16px 0 25px;
  justify-content: flex-end;
`;

const IconContainer = styled(View)`
  width: 40;
  height: 40;
  background-color: ${COLORS.eggWhite};
  justify-content: center;
  align-items: center;
  border-radius: 20;
  margin-bottom: 8px;
`;

const MainItem = styled(View)`
  align-items: center;
  margin-bottom: 20px;
`;

const MainItemValue = styled(Text)`
  font-size: 24px;
  line-height: 24px;
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  color: ${COLORS.eggWhite};
`;

const MainItemUnits = styled(Text)`
  font-size: 16px;
`;

const MainItemName = styled(Text)`
  font-size: 16px;
  line-height: 24px;
  font-family: ${getFontFamily('AlegreyaSans')};
  color: ${COLORS.tabascoDark};
`;

const ItemsContainer = styled(View)`
  flex-direction: row;
  justify-content: center;
  align-items: center;
`;

const Item = styled(View)`
  justify-content: center;
  align-items: center;
  width: 115;
  padding: 0 5px;
`;

const ItemBox = styled(View)`
  justify-content: center;
  align-items: center;
  flex-direction: row;
  width: 115;
  padding: 0 5px;
`;

const ItemValue = styled(Text)`
  font-size: 14px;
  line-height: 20px;
  font-family: ${getFontFamily('WorkSans')};
  color: ${COLORS.eggWhite};
`;

const ItemUnits = styled(Text)`
  font-size: 14px;
`;

const ItemName = styled(Text)`
  font-size: 14px;
  line-height: 24px;
  font-family: ${getFontFamily('AlegreyaSans')};
  color: ${COLORS.tabascoDark};
`;

const Divider = styled(View)`
  height: 40;
  width: 1;
  background-color: ${COLORS.tabascoDark};
`;
