import React, { useCallback, useState, useEffect, useMemo } from 'react';
import styled from 'styled-components';
import { useDispatch, useSelector } from 'react-redux';
import { widthPercentageToDP } from 'react-native-responsive-screen';

import { useTranslation } from 'react-i18next';
import { View, Text, ActivityIndicator, Alert, ScrollView, RefreshControl, Keyboard } from 'react-native';
import { useNavigation } from '@react-navigation/core';

import { ScreenHeader, CallButton } from 'molecules';
import { Icon, EIconsNames, Input, Button, EButtonTheme } from 'atoms';
import { getFontFamily } from 'services/FontService';

import {
  sendComplaint,
  IState,
  ComplaintStatus,
  deleteComplaint,
  getComplaint,
  resetComplaint,
  refreshComplaint,
} from 'core';

import { InfoView } from './InfoView';
import { ShopDetails } from './ShopDetails';
import { COLORS } from 'core/constants';
import Animated, { Easing } from 'react-native-reanimated';
import { useKeyboardListener } from 'hooks/useKeyboardListener';
import { isIOS } from 'services/PlatformService';

interface IParams {
  pickUpNumber: number;
  providerName: string;
  address: string;
  zip: string;
  country: string;
  phone: string;
  email: string;
  orderId: number;
}

interface IProps {
  route: { params: IParams };
}

export const Complaint = ({ route }: IProps) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { t } = useTranslation('complaint');
  const { t: tCommon } = useTranslation('common');
  const [problemDescription, setProblemDescription] = useState('');
  const isLoading = useSelector(({ complaint: { loading } }: IState) => loading);
  const isValid = problemDescription.length !== 0;
  const buttonTranslateY = useMemo(() => new Animated.Value(0), []);

  const { complaintId, complaintStatus, complaintText, answer, refundPercentage } = useSelector(
    ({ complaint: { id, complaintStatus, complaintText, answer, refundPercentage } }: IState) => ({
      complaintId: id,
      complaintStatus,
      complaintText,
      answer,
      refundPercentage,
    }),
  );

  const {
    params: { pickUpNumber, providerName, address, zip, country, phone, email, orderId },
  } = route;

  useKeyboardListener(
    event => {
      const duration = event.duration || 100;

      Animated.timing(buttonTranslateY, {
        toValue: isIOS ? -event.endCoordinates.height : -event.endCoordinates.height - 20,
        duration,
        easing: Easing.linear,
      }).start();
    },
    event => {
      const duration = event.duration || 100;

      Animated.timing(buttonTranslateY, {
        toValue: 1,
        duration,
        easing: Easing.linear,
      }).start();
    },
  );

  const goBackHandler = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const onChange = useCallback(
    (text: string) => {
      if (text.length > 200) {
        return;
      }

      setProblemDescription(text);
    },
    [setProblemDescription],
  );

  useEffect(() => {
    dispatch(getComplaint(orderId));

    return () => {
      dispatch(resetComplaint());
    };
  }, []);

  const sendComplaintHandler = () => {
    Animated.timing(buttonTranslateY, {
      toValue: 0,
      duration: 100,
      easing: Easing.linear,
    }).start(({ finished }) => {
      if (finished) {
        Keyboard.dismiss();

        requestAnimationFrame(() => dispatch(sendComplaint({ orderId, complaintText: problemDescription })));
      }
    });
  };

  const isOpen = complaintId && ComplaintStatus.OPEN === complaintStatus;
  const isResolved = complaintId && ComplaintStatus.RESOLVED === complaintStatus;

  const deleteComplaintHandler = () => {
    Alert.alert(
      t('Cancel complaint'),
      t('Are you sure?'),
      [
        {
          text: tCommon('No'),
          style: 'cancel',
        },
        { text: tCommon('Yes'), onPress: () => dispatch(deleteComplaint(complaintId)) },
      ],
      { cancelable: false },
    );
  };

  const titles = {
    [ComplaintStatus.OPEN]: t('Complaint is being processed'),
    [ComplaintStatus.RESOLVED]: t('Complaint is closed'),
  };

  return (
    <>
      <ScreenHeader text={t('Complaint')} onPress={goBackHandler}>
        <Icon name={EIconsNames.arrow} width={24} height={24} />
      </ScreenHeader>

      <Content>
        {!isLoading ? (
          <ScrollWrapper
            contentContainerStyle={{ paddingBottom: 240 }}
            keyboardDismissMode={'on-drag'}
            keyboardShouldPersistTaps="handled"
            refreshControl={
              <RefreshControl refreshing={false} onRefresh={() => dispatch(refreshComplaint(orderId))} />
            }>
            <TitleWrapper>
              <Title>{complaintStatus ? titles[complaintStatus] : t('Make a complaint')}</Title>
              <PickupNumber>
                {t('Order')} #{pickUpNumber}
              </PickupNumber>
            </TitleWrapper>
            {isResolved && (
              <>
                <Container>
                  <InputWrapper>
                    <View style={{ marginBottom: 20 }}>
                      <InfoView
                        title={t('Status')}
                        text={
                          refundPercentage ? t('rufundMessage', { refundPercentage }) : t('Complaint has been closed')
                        }
                      />
                    </View>
                    {answer && <InfoView title={t(`answer`, { providerName })} text={answer} />}
                  </InputWrapper>
                </Container>
                <Divider />
              </>
            )}
            <Container>
              {isOpen || isResolved ? (
                <BoxComplainText isResolved={isResolved}>
                  <InfoView title={t('Description of the problem')} text={complaintText} />
                </BoxComplainText>
              ) : (
                <InputContainer>
                  <Input
                    value={problemDescription}
                    label={t('Problem description')}
                    onChangeHandler={onChange}
                    labelColor={COLORS.charcoalLight}
                    activeLabelColor={COLORS.charcoalLight}
                    inputColor={COLORS.charcoal}
                    borderColor={COLORS.charcoal}
                    multiline={true}
                  />
                  <SymbolsCountWrapper>
                    <SymbolsCount>{problemDescription.length}/200</SymbolsCount>
                  </SymbolsCountWrapper>
                </InputContainer>
              )}
            </Container>
            {isResolved && <Divider />}
            {isResolved && (
              <MessageWrapper>
                <Message>{t('If you have further questions, please contact the shop directly')}</Message>
              </MessageWrapper>
            )}
            <CallWrapper>
              <CallButton phoneNumber={phone} message={t('Call the shop')} />
            </CallWrapper>
            <ShopDetails
              providerName={providerName}
              address={address}
              zip={zip}
              country={country}
              phone={phone}
              email={email}
            />
          </ScrollWrapper>
        ) : (
          <IndicatorWrapper>
            <Preloader size="large" color="black" />
          </IndicatorWrapper>
        )}
        {!isResolved && !isLoading && (
          <ButtonWrapper style={{ transform: [{ translateY: buttonTranslateY }] }}>
            {!isOpen ? (
              <Button
                text={t('Send complaint')}
                theme={EButtonTheme.redLight}
                onPress={sendComplaintHandler}
                disabled={!isValid}
              />
            ) : (
              <Button text={t('Cancel complaint')} theme={EButtonTheme.black} onPress={deleteComplaintHandler} />
            )}
          </ButtonWrapper>
        )}
      </Content>
    </>
  );
};

const TitleWrapper = styled(View)`
  margin-top: 24;
  align-items: flex-start;
  padding-left: 16;
  margin-bottom: 24;
`;

const Title = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 36px;
  line-height: 48px;
  color: ${COLORS.charcoal};
`;

const PickupNumber = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  color: ${COLORS.charcoal};
  font-size: 16px;
  line-height: 24px;
`;

const Content = styled(View)`
  width: 100%;
  height: 100%;
  background-color: ${COLORS.eggWhite};
  align-items: center;
`;

const InputWrapper = styled(View)`
  width: 100%;
`;

const Container = styled(View)`
  position: relative;
  padding-left: 16;
  padding-right: 16;
`;

const ButtonWrapper = styled(Animated.View)`
  position: absolute;
  bottom: ${isIOS ? 170 : 190};
  width: 100%;
  align-items: center;
`;

const IndicatorWrapper = styled(View)`
  width: 100%;
  height: 100%;
  position: absolute;
  align-items: center;
`;

const Preloader = styled(ActivityIndicator)`
  margin-top: 200;
`;

const Message = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  font-size: 16px;
  line-height: 24px;
  text-align: left;
  color: ${COLORS.charcoal};
`;

const ScrollWrapper = styled(ScrollView)`
  width: 100%;
  height: 100%;
  background-color: ${COLORS.eggWhite};
`;

const MessageWrapper = styled(View)`
  width: 100%;
  margin: 16px;
`;

const CallWrapper = styled(View)`
  width: ${widthPercentageToDP(91.5)};
  align-self: center;
`;

const Divider = styled(View)`
  height: 1px;
  width: 100%;
  background: ${COLORS.divider};
  margin-bottom: 16;
  margin-top: 16;
`;

const InputContainer = styled(View)`
  margin-top: 30;
  margin-bottom: 24;
`;

const SymbolsCountWrapper = styled(View)`
  height: 20;
  width: 100%;
  align-self: flex-end;
`;

const SymbolsCount = styled(Text)`
  font-size: 14px;
  line-height: 20px;
  color: ${COLORS.grey};
  font-family: ${getFontFamily('AlegreyaSans', 400)};
`;

const BoxComplainText = styled(View)<{ isResolved: boolean }>`
  margin-bottom: ${({ isResolved }) => (isResolved ? 0 : 24)};
`;
