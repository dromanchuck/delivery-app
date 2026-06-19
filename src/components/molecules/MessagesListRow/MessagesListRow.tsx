import React from 'react';
import styled from 'styled-components';
import { View, Text } from 'react-native';

import { getFontFamily } from 'services/FontService';

import { EIconsNames, Icon, RectButton } from 'atoms';
import { WINDOW_WIDTH } from 'services/PlatformService';
import { COLORS } from 'core/constants';
import { SwipeToDelete } from '../SwipeToDelete';

interface IMessagesListRow {
  viewed?: boolean;
  lastRow?: boolean;
}
interface IProps extends IMessagesListRow {
  topic: string;
  date: string;
  icon?: EIconsNames;
  onPress: () => void;
  onPressDelete: () => void;
}

export const MessagesListRow = ({
  topic = 'Topic',
  date,
  icon = EIconsNames.mail,
  onPressDelete,
  onPress,
  lastRow = false,
  viewed,
}: IProps) => {
  return (
    <SwipeToDelete onPress={onPressDelete}>
      <Wrapper onPress={onPress}>
        <RowContainer>
          <MessageIcon>
            <Icon name={viewed ? EIconsNames[icon] : EIconsNames.redMail} width={24} height={24} />
          </MessageIcon>
          <Content lastRow={lastRow}>
            <MessageText viewed={viewed}>{topic}</MessageText>
            <MessageDate>{date}</MessageDate>
            {!lastRow && <Line />}
          </Content>
        </RowContainer>
      </Wrapper>
    </SwipeToDelete>
  );
};

const RowContainer = styled(View)<IMessagesListRow>`
  flex-direction: row;
  width: 100%;
`;

const Wrapper = styled(RectButton)`
  padding-left: 16;
  background-color: ${COLORS.eggWhite};
`;

const MessageIcon = styled(View)`
  width: 32px;
  align-items: center;
  justify-content: center;
  margin-right: 16px;
`;

const MessageText = styled(Text)<IMessagesListRow>`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-size: 18px;
  line-height: 28px;
  padding-top: 5px;
  color: ${COLORS.charcoal};
  font-weight: ${({ viewed }) => (viewed ? 500 : 'bold')};
  flex-wrap: wrap;
  width: ${WINDOW_WIDTH - 160};
`;

const MessageDate = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-weight: normal;
  font-size: 14px;
  line-height: 20px;
  color: ${COLORS.charcoalLight};
`;

const Line = styled(View)`
  height: 1px;
  width: 100%;
  background-color: ${COLORS.divider};
  margin-top: 15px;
`;

const Content = styled(View)<IMessagesListRow>`
  padding-top: 16px;
  width: ${WINDOW_WIDTH - 64};
  ${({ lastRow }) => (lastRow ? `padding-bottom: 16;` : '')}
`;
