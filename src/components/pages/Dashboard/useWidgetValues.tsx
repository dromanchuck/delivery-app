import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import i18next from 'i18next';

import { widgetTips, widgetRatings, widgetReducedWaste, widgetRecommendations } from 'assets/img';
import { selectDashboardStatistics } from 'core/selectors';
import { getDisplayedPrice } from 'core/helpers';
import { COLORS } from 'core/constants';

import { IWidget } from './Widget';

export const useWidgetValues = (): IWidget[] => {
  const { t } = useTranslation('dashboard');

  const { ratings_count, recommendations, reduced_waste, tips } = useSelector(selectDashboardStatistics);

  return [
    {
      title: t('Tips'),
      image: widgetTips,
      shareText: t('shareTips', { tips }),
      description: t('Tipping is an important support for the shops, which goes directly to the employees'),
      value: getDisplayedPrice('EUR', tips),
      unit: '€',
      color: COLORS.charcoal,
    },
    {
      title: t('Reduced waste'),
      image: widgetReducedWaste,
      shareText: t('shareWaste', { reduced_waste }),
      description: t('Your decision to avoid waste has an enormous impact to the protection of the environment'),
      value: i18next.language === 'de' ? getDisplayedPrice('EUR', reduced_waste) : reduced_waste,
      unit: 'kg',
      color: COLORS.eggWhite,
    },
    {
      title: t('Recommendations'),
      image: widgetRecommendations,
      shareText: t('shareRecommendations', { recommendations }),
      description: t('With each recommendation to a shop, you help the shop and the Delivery-Appcommunity to grow'),
      value: recommendations,
      color: COLORS.charcoal,
      unit: '',
    },
    {
      title: t('Ratings'),
      image: widgetRatings,
      shareText: t('shareRatings', { ratings_count }),
      description: t('Your ratings of shops help the Delivery-Appcommunity to find the best and tastiest offer'),
      value: ratings_count,
      color: COLORS.eggWhite,
      unit: '',
    },
  ];
};
