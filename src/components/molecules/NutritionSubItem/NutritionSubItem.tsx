import React, { memo } from 'react';
import { Text, View } from 'react-native';
import styled from 'styled-components';

import { getFontFamily } from 'services/FontService';
import { LineProgress } from 'atoms';
import { COLORS } from 'core/constants';

interface IProps {
  title: string;
  subtitle: string;
  portion: number;
  isLast?: boolean;
}

export const NutritionSubItem = memo(({ title, subtitle, portion, isLast = false }: IProps) => {
  return (
    <Container isLast={isLast}>
      <CaptionContainer>
        <TextContainer>
          <Title>{title}</Title>
          {subtitle ? <Subtitle>{subtitle}</Subtitle> : null}
        </TextContainer>
        <Title>{portion + '' + '%'}</Title>
      </CaptionContainer>
      {typeof portion === 'number' ? <LineProgress value={portion / 100} /> : null}
    </Container>
  );
});

const Container = styled(View)<{ isLast: boolean }>`
  padding: 17px 16px ${({ isLast }) => (isLast ? 18 : 0)}px;
  background-color: ${COLORS.charcoal};
`;

const CaptionContainer = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12;
`;

const TextContainer = styled(View)`
  flex-direction: row;
  justify-content: center;
  align-items: center;
`;

const Title = styled(Text)`
  color: ${COLORS.eggWhite};
  font-size: 16px;
  line-height: 20px;
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  margin-bottom: 3px;
`;

const Subtitle = styled(Text)`
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 16px;
  line-height: 20px;
  margin-left: 15;
`;
