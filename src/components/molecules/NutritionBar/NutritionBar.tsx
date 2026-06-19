import React from 'react';
import styled from 'styled-components';
import { View, Text } from 'react-native';
import Image from 'react-native-fast-image';
import { FlatList } from 'react-native-gesture-handler';

import { getFontFamily } from 'services/FontService';
import { WINDOW_WIDTH } from 'services/PlatformService';
import { INutritionIcon } from 'core';
import { useTranslation } from 'react-i18next';
import { Icon, EIconsNames } from 'atoms';
import { CallButton } from '../CallButton/CallButton';
import { COLORS } from 'core/constants';

interface IProps {
  ingredients: INutritionIcon[];
  phone: string;
}

export const NutritionBar = ({ ingredients, phone }: IProps) => {
  const { t } = useTranslation('productDetailes');

  return (
    <Ingredients>
      <Title>{t('Ingredients')}</Title>
      <NutritionBarContainer>
        <NutritionBarRow>
          {ingredients && ingredients.length ? (
            <FlatList
              horizontal={true}
              data={ingredients}
              keyExtractor={item => {
                return `${item.name}`;
              }}
              showsHorizontalScrollIndicator={false}
              renderItem={({
                item: { name, icon_url: iconUrl, client_compatible },
                index,
              }: {
                item: INutritionIcon;
              }) => {
                return (
                  <NutritionItem>
                    <NutritionIcon>
                      {iconUrl ? <IconIngredient source={{ uri: iconUrl }} resizeMode={'contain'} /> : null}
                      {!client_compatible && (
                        <IconAttention>
                          <Icon name={EIconsNames.attention} width={16} height={16} />
                        </IconAttention>
                      )}
                    </NutritionIcon>
                    <Name>{name}</Name>
                    {index !== ingredients.length - 1 ? <Divider /> : null}
                  </NutritionItem>
                );
              }}
            />
          ) : (
            <NoIngredients>
              <Info>
                <Name>{t('The shop did not indicate any ingredients')}</Name>
              </Info>
              {Boolean(phone) && (
                <CallButton phoneNumber={phone} message={t('Call the shop to clarify the information')} />
              )}
            </NoIngredients>
          )}
        </NutritionBarRow>
      </NutritionBarContainer>
    </Ingredients>
  );
};

const NutritionBarContainer = styled(View)`
  flex-direction: row;
  align-items: center;
`;

const NutritionBarRow = styled(View)`
  padding: 20px 0 10px 0;
  flex: 1;
  flex-direction: row;
  justify-content: flex-start;
  align-items: flex-start;
`;

const NutritionItem = styled(View)`
  padding: 12px 43px 10px;
  align-items: center;
`;

const IconIngredient = styled(Image)`
  width: 56px;
  height: 56px;
  margin-left: -10;
  margin-top: -10;
`;

const NutritionIcon = styled(View)`
  background: ${COLORS.tabasco};
  width: 40px;
  height: 40px;
  border-radius: 20px;
  border-width: 2;
  border-color: ${COLORS.charcoal};
`;

const Name = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  margin-top: 8px;
  color: #07010f;
  font-size: 14px;
  line-height: 20px;
  text-align: center;
`;

const Title = styled(Text)`
  font-size: 24px;
  line-height: 36px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  color: ${COLORS.charcoal};
  padding-top: 25px;
  margin-left: 16;
`;

const Ingredients = styled(View)`
  width: ${WINDOW_WIDTH};
  border-bottom-width: 1;
  border-bottom-color: ${COLORS.divider};
`;

const NoIngredients = styled(View)`
  width: ${WINDOW_WIDTH};
  padding: 16px 0;
  align-items: center;
  padding-left: 15;
  padding-right: 15;
`;

const Info = styled(View)`
  padding: 0 16px 17px;
  border-bottom-width: 2px;
  margin-left: -16;
  border-bottom-color: #f4f4f4;
`;

const IconAttention = styled(View)`
  width: 17px;
  height: 17px;
  margin: -18px -6px 0 auto;
`;

const Divider = styled(View)`
  height: 40;
  width: 1;
  position: absolute;
  background: ${COLORS.divider};
  right: 0;
  top: 50%;
`;
