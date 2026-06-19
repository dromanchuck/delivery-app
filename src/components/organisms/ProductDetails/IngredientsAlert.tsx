import React, { memo } from 'react';
import { View, Text } from 'react-native';
import styled from 'styled-components';

import { getFontFamily } from 'services/FontService';
import { useTranslation } from 'react-i18next';
import { COLORS } from 'core/constants';

interface IProps {
  customFields: any; // @TODO
}

export const IngredientsAlert = memo(({ customFields }: IProps) => {
  const { ingredients } = customFields;

  const incompatible = ingredients?.filter(({ client_compatible }) => !client_compatible) || [];
  const incompatibleLength = Boolean(incompatible.length);

  const { t } = useTranslation('productDetailes');

  return incompatibleLength ? (
    <IncompatibleIngredients>
      <Divider />
      <IncompatibleIngredientsText>{t('Contains ingredients you don’t like')}</IncompatibleIngredientsText>
    </IncompatibleIngredients>
  ) : null;
});

const IncompatibleIngredients = styled(View)`
  padding: 16px 16px 0;
  border-radius: 6px;
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-bottom: 24;
`;

const IncompatibleIngredientsText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  color: ${COLORS.charcoal};
  padding-left: 10px;
  font-size: 16px;
  line-height: 24px;
`;

const Divider = styled(View)`
  width: 2px;
  height: 100%;
  background: ${COLORS.tabasco};
`;
