import React, { useCallback, useEffect } from 'react';
import styled from 'styled-components';
import { View, RefreshControl, Alert, StatusBar, ActivityIndicator, FlatList } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackNavigationProp } from '@react-navigation/stack';
import { useDispatch, useSelector } from 'react-redux';
import { widthPercentageToDP } from 'react-native-responsive-screen';

import { ScreenHeader, MessagesListRow } from 'molecules';
import { getUserMessagesAction, IMessage, deleteMessage, IState, viewMessage, initProviders } from 'core';
import { EIconsNames, Icon } from 'atoms';
import { selectMessages, selectSearchProviders } from 'core/selectors';
import { isLastRow } from 'helpers';
import { WINDOW_WIDTH, WINDOW_HEIGHT } from 'services/PlatformService';
import { ExtraPage } from 'organisms/ExtraPage';
import { COLORS } from 'core/constants';

interface IProps {
  navigation: StackNavigationProp<{ MessageDetails: IMessage }>;
  route: { params: { fromPush?: boolean } };
}

const flatListStyling = {
  paddingTop: 0,
  paddingBottom: 62,
};

export const Messages = ({ navigation, route }: IProps) => {
  const fromPush = route?.params?.fromPush;

  const { t } = useTranslation('messages');
  const { t: tCommon } = useTranslation('common');
  const dispatch = useDispatch();
  const { error } = useSelector(({ messages: error }: IState) => error);
  const { isLoading: isLoadingProviders } = useSelector(selectSearchProviders);

  useEffect(() => {
    dispatch(getUserMessagesAction());
  }, [dispatch]);

  useEffect(() => {
    if (error && error.message) {
      Alert.alert(tCommon('Something went wrong'));
    }
  }, [error]);

  const { messages, isLoading } = useSelector(selectMessages);

  const onPressDelete = useCallback(
    (id: number) => {
      dispatch(deleteMessage(id));
    },
    [dispatch],
  );

  const goBackHandler = useCallback(() => {
    if (fromPush && isLoadingProviders) {
      dispatch(initProviders());
    }
    navigation.goBack();
  }, [dispatch, navigation, initProviders, fromPush]);

  const messageDetails = (message: IMessage) => () => {
    if (!message.viewed) {
      dispatch(viewMessage(message.id));
    }

    navigation.navigate('MessageDetails', message);
  };

  const { title, text, icon, width, height } = {
    title: t('Empty mailbox'),
    text: t(`You didn't received any message yet`),
    icon: EIconsNames.emptyMessages,
    width: 124,
    height: 118,
  };

  return (
    <>
      <StatusBar barStyle="light-content" />
      <MessagesContainer>
        <ScreenHeader text={t('Messages')} onPress={goBackHandler}>
          <Icon name={EIconsNames.arrow} width={24} height={24} />
        </ScreenHeader>

        <MessagesWrapper>
          <MessagesListContainer>
            {!isLoading ? (
              <>
                {Boolean(messages && messages.length) ? (
                  <MessagesList
                    data={messages}
                    showsVerticalScrollIndicator={false}
                    showsHorizontalScrollIndicator={false}
                    refreshControl={
                      <RefreshControl
                        onRefresh={() => dispatch(getUserMessagesAction())}
                        refreshing={false}
                        tintColor={COLORS.charcoalMedium}
                        progressBackgroundColor={COLORS.charcoalMedium}
                      />
                    }
                    contentContainerStyle={flatListStyling}
                    keyExtractor={item => {
                      const { id }: IMessage = item as IMessage;
                      return String(id);
                    }}
                    renderItem={({ item, index }) => {
                      const { id, topic, date, viewed }: IMessage = item as IMessage;

                      return (
                        <MessagesListRow
                          topic={topic || ''}
                          date={date}
                          onPressDelete={() => onPressDelete(id)}
                          lastRow={isLastRow(index, messages)}
                          viewed={viewed}
                          onPress={messageDetails(item as IMessage)}
                        />
                      );
                    }}
                  />
                ) : (
                  <ExtraPage title={title} text={text} icon={icon} width={width} height={height} />
                )}
              </>
            ) : (
              <Wrapper>
                <ActivityIndicator size="large" color={'black'} />
              </Wrapper>
            )}
          </MessagesListContainer>
        </MessagesWrapper>
      </MessagesContainer>
    </>
  );
};

const MessagesContainer = styled(View)`
  height: 100%;
  height: ${WINDOW_HEIGHT + 50};
`;

const MessagesListContainer = styled(View)`
  align-self: center;
  width: 100%;
  flex: 1;
`;

const MessagesList = styled(FlatList)`
  width: ${widthPercentageToDP(100)};
  margin: auto;
`;

const MessagesWrapper = styled(View)`
  flex: 1;
  align-items: center;
  width: 100%;
  width: ${WINDOW_WIDTH};
`;

const Wrapper = styled(View)`
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: center;
`;
