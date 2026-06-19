import React from 'react';
import styled from 'styled-components';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackNavigationProp } from '@react-navigation/stack';
import { useDispatch } from 'react-redux';
import HTML from 'react-native-render-html';
import { widthPercentageToDP } from 'react-native-responsive-screen';
import { ScrollView } from 'react-native-gesture-handler';

import { ScreenHeader } from 'molecules';
import { IMessage, deleteMessage } from 'core';
import { EIconsNames, Icon } from 'atoms';
import { useOnceCallback } from 'hooks';
import { getFontFamily } from 'services/FontService';
import { COLORS, htmlStylesContent } from 'core/constants';

interface IProps {
  navigation: StackNavigationProp<{ Messages: undefined }>;
  route: { params: IMessage };
}

export const MessageDetails = ({ route: { params }, navigation }: IProps) => {
  const { t } = useTranslation('messages');
  const dispatch = useDispatch();

  const { message, topic = 'Topic', date, id } = params;

  const pressDeleteMessage = () => {
    dispatch(deleteMessage(id));
    navigation.navigate('Messages');
  };

  const onDelete = () => {
    Alert.alert(
      t('Remove message'),
      t('Are you sure?'),
      [
        {
          text: t('Cancel'),
          style: 'cancel',
        },
        { text: t('Ok'), onPress: pressDeleteMessage },
      ],
      { cancelable: false },
    );
  };

  const goBackHandler = useOnceCallback(navigation.goBack);

  return (
    <>
      <ScreenHeader
        text={t('Message Details')}
        onPress={goBackHandler}
        rightButton={
          <Trash onPress={onDelete}>
            <Icon name={EIconsNames.trashWhite} />
          </Trash>
        }>
        <Icon name={EIconsNames.arrow} width={24} height={24} />
      </ScreenHeader>

      <MessageWrapper>
        <MessageBox
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingTop: 24, paddingBottom: 32 }}>
          <Message>
            <Topic>{topic}</Topic>
            <MessageDate>{date}</MessageDate>
            <MessageContent>
              <HTML html={message} tagsStyles={htmlStylesContent} />
            </MessageContent>
          </Message>
        </MessageBox>
      </MessageWrapper>
    </>
  );
};

const MessageBox = styled(ScrollView)``;

const Message = styled(View)`
  margin: 0 auto 40px;
  width: ${widthPercentageToDP(91.5)};
  text-align: left;
`;

const MessageWrapper = styled(View)`
  width: ${widthPercentageToDP(100)};
  align-items: center;
  height: 100%;
`;

const Topic = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 24px;
  line-height: 36px;
  color: ${COLORS.charcoal};
`;

const MessageDate = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoalLight};
  font-style: normal;
  font-weight: normal;
  padding-bottom: 16px;
`;

const MessageContent = styled(View)``;

const Trash = styled(TouchableOpacity)`
  position: absolute;
  right: 16;
  bottom: 16;
  z-index: 12;
`;
