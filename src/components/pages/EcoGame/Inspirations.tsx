import React from 'react';
import { useTranslation } from 'react-i18next';

import { EIconsNames, Icon } from 'atoms';
import styled from 'styled-components';
import { Text, View } from 'react-native';
import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

interface IProps {
  lightTitle?: boolean;
}

export const Inspirations = ({ lightTitle }: IProps) => {
  const { t } = useTranslation('ecoGame');

  return (
    <InspirationsContainer>
      <InspirationsTitle lightTitle={lightTitle}>{t('Here are some inspirations for you')}</InspirationsTitle>
      <InspirationsItemContainer>
        <Icon name={EIconsNames.inspirationBycicle} width={32} height={32} />
        <InspirationsItemTextContainer>
          <InspirationsItemTitle>{t('With a bicycle')}</InspirationsItemTitle>
        </InspirationsItemTextContainer>
      </InspirationsItemContainer>

      <InspirationsItemContainer>
        <Icon name={EIconsNames.inspirationFoot} width={32} height={32} />
        <InspirationsItemTextContainer>
          <InspirationsItemTitle>{t('By foot')}</InspirationsItemTitle>
        </InspirationsItemTextContainer>
      </InspirationsItemContainer>

      <InspirationsItemContainer>
        <Icon name={EIconsNames.inspirationBrougham} width={32} height={32} />
        <InspirationsItemTextContainer>
          <InspirationsItemTitle>{t('In a Pumpkin Coach')}</InspirationsItemTitle>
          <InspirationsItemSubtitleContainer>
            <InspirationsItemSubtitleValue>{t('Style', { style: '100%' })}</InspirationsItemSubtitleValue>
          </InspirationsItemSubtitleContainer>
        </InspirationsItemTextContainer>
      </InspirationsItemContainer>
    </InspirationsContainer>
  );
};

const InspirationsTitle = styled(Text)<{ lightTitle?: boolean }>`
  font-family: ${getFontFamily('Alegreya', 400)};
  font-size: 16px;
  line-height: 22px;
  color: ${({ lightTitle }) => (lightTitle ? COLORS.charcoalLight : COLORS.charcoal)};
`;

const InspirationsContainer = styled(View)`
  margin: 16px 0px 19px 56px;
`;

const InspirationsItemContainer = styled(View)`
  flex-direction: row;
  align-items: center;
  margin-top: 16px;
`;

const InspirationsItemTextContainer = styled(View)`
  margin-left: 16px;
`;

const InspirationsItemTitle = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  font-size: 18px;
  line-height: 28px;
  color: ${COLORS.charcoal};
`;

const InspirationsItemSubtitleContainer = styled(View)`
  flex-direction: row;
  align-items: center;
`;

const InspirationsItemSubtitleValue = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 16px;
  line-height: 20px;
  color: ${COLORS.charcoal};
`;
