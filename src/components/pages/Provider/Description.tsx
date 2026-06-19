import React from 'react';
import styled from 'styled-components';
import Animated from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import ReadMore from '@fawazahmed/react-native-read-more';

import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

interface IProps {
  children: string;
}

export const Description = ({ children: text }: IProps) => {
  const { t } = useTranslation('productsList');

  return (
    <DescriptionWrapper>
      <DescriptionText
        numberOfLines={3}
        seeMoreStyle={{ background: COLORS.eggWhite, color: COLORS.green }}
        seeLessStyle={{ color: COLORS.green, marginLeft: -3 }}
        seeMoreText={t('more')}
        seeLessText={t('less')}
        animate={false}
        backgroundColor={COLORS.eggWhite}>
        {text}
      </DescriptionText>
    </DescriptionWrapper>
  );
};

const DescriptionText = styled(ReadMore)`
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoal};
`;

const DescriptionWrapper = styled(Animated.View)`
  margin-bottom: 20;
  padding-left: 15;
  padding-right: 15;
`;
