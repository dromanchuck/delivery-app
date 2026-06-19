import React, { memo } from 'react';
import { useTranslation } from 'react-i18next';

import { CreateRecommendationForm } from './CreateRecommendationForm';
import { RecommendProviderTemplate } from './RecommendProviderTemplate';

interface IProps {
  navigation: any;
}

export const CreateRecommendProvider = memo(({ navigation }: IProps) => {
  const { t } = useTranslation('recommendProvider');

  return (
    <RecommendProviderTemplate navigation={navigation} headerTitle={t('Recommend a shop')}>
      <CreateRecommendationForm navigation={navigation} />
    </RecommendProviderTemplate>
  );
});
