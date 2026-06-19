import React from 'react';
import styled from 'styled-components';
import { View, Text } from 'react-native';
import { useTranslation } from 'react-i18next';

import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

interface IProps {
  children: string;
  message: string;
  isRequired: boolean;
  isValid: boolean;
  highlightTitle: boolean;
  showRequired: boolean;
}

export const SectionTitle = ({ children, message, isRequired, isValid, highlightTitle, showRequired }: IProps) => {
  const { t } = useTranslation('productDetailes');

  return (
    <Wrapper>
      <TextWrapper>
        <MessageWrapper>
          <Title>{children}</Title>
          {isRequired && (
            <MessageBox>
              <Message style={{ color: showRequired && !isValid ? COLORS.tabasco : COLORS.eggWhite }}>
                {t('Required')}
              </Message>
              <Dot />
              <Message style={{ color: highlightTitle ? COLORS.tabasco : COLORS.eggWhite }}>{message}</Message>
            </MessageBox>
          )}
          {!isRequired && (
            <MessageBox>
              <Message style={{ color: highlightTitle ? COLORS.tabasco : COLORS.eggWhite }}>{message}</Message>
            </MessageBox>
          )}
        </MessageWrapper>
      </TextWrapper>
    </Wrapper>
  );
};

const Wrapper = styled(View)`
  flex-direction: row;
  align-items: center;
`;

const Title = styled(Text)`
  color: ${COLORS.eggWhite};
  text-transform: uppercase;
  font-family: ${getFontFamily('WorkSans', 700)};
  font-size: 16px;
  line-height: 16px;
  margin-right: 16;
  padding-bottom: 6;
`;

const TextWrapper = styled(View)``;

const Message = styled(Text)`
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('Alegreya')};
  font-size: 16px;
  font-size: 16px;
  margin-top: -4px;
`;

const Dot = styled(View)`
  width: 4px;
  height: 4px;
  background-color: rgba(134, 134, 134, 0.5);
  margin: 0 8px;
  border-radius: 4px;
`;

const MessageWrapper = styled(View)`
  flex-direction: row;
  align-items: flex-start;
  flex-wrap: wrap;
  margin-right: 24px;
`;

const MessageBox = styled(View)`
  flex-direction: row;
  align-items: center;
`;
