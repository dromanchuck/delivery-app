import { COLORS } from 'core/constants';
import React, { memo } from 'react';
import { View, Text } from 'react-native';
import { getFontFamily } from 'services/FontService';
import styled from 'styled-components';

interface IProps {
  title: string;
  subTitle?: string;
  fullWidth?: boolean;
}

export const RecommendProviderTitles = memo(({ title, subTitle, fullWidth }: IProps) => {
  if (!title && !subTitle) {
    return null;
  }

  return (
    <TextBox>
      {Boolean(title) && <Title style={{ paddingLeft: fullWidth ? 16 : 0 }}>{title}</Title>}
      {Boolean(subTitle) && (
        <SubTitle style={{ paddingLeft: fullWidth ? 16 : 0, paddingRight: fullWidth ? 16 : 0 }}>{subTitle}</SubTitle>
      )}
    </TextBox>
  );
});

const TextBox = styled(View)`
  padding: 34px 0 20px;
`;

const Title = styled(Text)`
  color: ${COLORS.charcoal};
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 36px;
  line-height: 48px;
  margin-bottom: 4;
`;

const SubTitle = styled(Text)`
  color: ${COLORS.charcoal};
  padding-top: 9px;
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  font-size: 16px;
  line-height: 24px;
`;

const Box = styled(View)`
  height: 24;
`;
