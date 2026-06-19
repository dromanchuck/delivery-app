import { COLORS } from 'core/constants';
import React, { memo } from 'react';
import { View, Text } from 'react-native';
import { getFontFamily } from 'services/FontService';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';

export const VesselsInstruction = memo(() => {
  const { t } = useTranslation('vessels');

  return (
    <>
      <Separator />
      <HowToReturnContainer>
        <HowToReturnTitle>{t('How to return the dishes')}</HowToReturnTitle>
        <HowToReturnRow>
          <HowToReturnRowLabel>
            <HowToReturnRowLabelText>1</HowToReturnRowLabelText>
          </HowToReturnRowLabel>
          <HowToReturnRowText>{t('Enjoy your order at your leisure')}</HowToReturnRowText>
        </HowToReturnRow>
        <HowToReturnRow>
          <HowToReturnRowLabel>
            <HowToReturnRowLabelText>2</HowToReturnRowLabelText>
          </HowToReturnRowLabel>
          <HowToReturnRowText>
            {t('Rinse the dishes briefly in cold water if you are not returning them the same day')}
          </HowToReturnRowText>
        </HowToReturnRow>
        <HowToReturnRow>
          <HowToReturnRowLabel>
            <HowToReturnRowLabelText>3</HowToReturnRowLabelText>
          </HowToReturnRowLabel>
          <HowToReturnRowText>{t('Return to a participating partner')}</HowToReturnRowText>
        </HowToReturnRow>
        <HowToReturnTip>{t('How to return description')}</HowToReturnTip>
      </HowToReturnContainer>
    </>
  );
});

const Separator = styled(View)`
  border-bottom-width: 1px;
  border-bottom-color: ${COLORS.beige};
  border-top-width: 1px;
  border-top-color: ${COLORS.beige};
  height: 10px;
  background-color: ${COLORS.divider};
`;

const HowToReturnContainer = styled(View)`
  padding: 24px;
`;

const HowToReturnTitle = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-size: 24px;
  font-weight: 500;
  line-height: 36px;
  color: ${COLORS.charcoal};
  margin-bottom: -8px;
`;

const HowToReturnRow = styled(View)`
  flex-direction: row;
  width: 100%;
  margin-top: 24px;
`;

const HowToReturnRowLabel = styled(View)`
  width: 24px;
  height: 24px;
  border-radius: 24px;
  background-color: ${COLORS.tabasco};
  justify-content: center;
  align-items: center;
  margin-right: 12px;
`;

const HowToReturnRowLabelText = styled(Text)`
  font-family: ${getFontFamily('WorkSans')};
  font-size: 14px;
  font-weight: 800;
  color: ${COLORS.eggWhite};
`;

const HowToReturnRowText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  color: ${COLORS.charcoal};
  margin-right: 24px;
`;

const HowToReturnTip = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: ${COLORS.charcoalLight};
  text-align: left;
  padding-right: 24px;
  margin-top: 16px;
`;
