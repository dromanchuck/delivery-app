import React, { memo } from 'react';
import { Text, View } from 'react-native';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';

import { EmptyCustomFieldsSection } from 'molecules';
import { COLORS } from 'core/constants';
import { Icon, EIconsNames } from 'atoms';
import { getFontFamily } from 'services/FontService';

interface IProps {
  customFields: any; // @TODO
  phone: string;
  isTopLine?: boolean;
  hasCaloriesInfo: boolean;
}

export const EmptyCustomFields = memo(({ hasCaloriesInfo, customFields, phone, isTopLine = false }: IProps) => {
  const { t } = useTranslation('productDetailes');

  return (
    <>
      {customFields?.ingredients?.length ? null : (
        <EmptyCustomFieldsSection title={t('Ingredients')} text={t('emptyIngredients')} isTopLine={false}>
          <Icon name={EIconsNames.emptyIngredients} width={163} height={160} />
        </EmptyCustomFieldsSection>
      )}
      {customFields?.nutrition?.length || hasCaloriesInfo ? null : (
        <EmptyCustomFieldsSection title={t('Nutrition')} text={t('emptyNutrition')} isTopLine={false}>
          <Icon name={EIconsNames.emptyNutrition} width={160} height={155} />
        </EmptyCustomFieldsSection>
      )}
      {customFields?.additives?.length ? null : (
        <EmptyCustomFieldsSection title={t('Additives')} text={t('emptyAdditives')} isTopLine={false} />
      )}
      <EmptyCustomFieldsSection isBottomLine={false}>
        <EmptyFieldsText>{t('emptyPhone')}</EmptyFieldsText>
        <BoxPhone>
          <Icon name={EIconsNames.phone} width={40} height={40} />
          <PhoneNumber>{phone}</PhoneNumber>
        </BoxPhone>
      </EmptyCustomFieldsSection>
    </>
  );
});

const EmptyFieldsText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  color: ${COLORS.charcoalLight};
  font-size: 14px;
  line-height: 20px;
  text-align: center;
  margin-bottom: 16px;
`;

const BoxPhone = styled(View)`
  justify-content: center;
  flex-direction: row;
  align-items: center;
`;

const PhoneNumber = styled(Text)`
  font-size: 16px;
  line-height: 24px;
  font-family: ${getFontFamily('WorkSans')};
  margin-left: 16px;
  color: ${COLORS.charcoal};
`;
