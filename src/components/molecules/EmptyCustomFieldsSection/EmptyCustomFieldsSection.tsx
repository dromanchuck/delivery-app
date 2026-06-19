import { View, Text } from 'react-native';
import React, { memo, ReactNode } from 'react';
import styled from 'styled-components';

import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

interface IProps {
  children?: ReactNode;
  title?: string;
  text?: string;
  isBottomLine?: boolean;
  isTopLine?: boolean;
}

export const EmptyCustomFieldsSection = memo(
  ({ children, title, text, isBottomLine = true, isTopLine = false }: IProps) => {
    return (
      <>
        {isTopLine && <Line />}
        <Container>
          {title ? <Title>{title}</Title> : null}
          <Box>
            {children ? <ChildrenContent>{children}</ChildrenContent> : null}
            {text ? <Content>{text}</Content> : null}
          </Box>
        </Container>
        {isBottomLine ? <Line /> : null}
      </>
    );
  },
);

const Container = styled(View)`
  margin: 23px 16px 24px;
`;

const Title = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  color: ${COLORS.charcoal};
  font-size: 24px;
  line-height: 36px;
  margin-bottom: 16px;
`;

const Content = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  color: ${COLORS.charcoal};
  font-size: 16px;
  line-height: 24px;
  text-align: center;
`;

const ChildrenContent = styled(View)`
  margin-bottom: 16px;
`;

const Box = styled(View)`
  align-items: center;
  padding: 32px 50px;
  background-color: ${COLORS.lightGray};
  width: 100%;
`;

const Line = styled(View)`
  height: 8px;
  width: 100%;
  background: ${COLORS.lightGray};
  border-top-width: 1;
  border-bottom-width: 1;
  border-color: ${COLORS.divider};
`;
