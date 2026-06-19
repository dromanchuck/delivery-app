import React, { forwardRef, RefObject } from 'react';
import { TextInput, View } from 'react-native';
import styled from 'styled-components';
import Animated from 'react-native-reanimated';
import { heightPercentageToDP, widthPercentageToDP } from 'react-native-responsive-screen';
import { useTranslation } from 'react-i18next';

import { BottomSheetInput as Input } from 'molecules';
import { AutoCapitalizeType } from 'atoms';

import { isIOS } from 'services/PlatformService';

interface IForm {
  cardNumber: string;
  date: string;
  cvv: string;
  name: string;

  setCardNumber: (cardNumber: string) => void;
  setDate: (date: string) => void;
  setCvv: (cvv: string) => void;
  setName: (name: string) => void;
}

export const Form = forwardRef(
  ({ cardNumber, date, cvv, name, setCardNumber, setDate, setCvv, setName }: IForm, ref) => {
    const { t } = useTranslation('newCardForm');

    return (
      <Content>
        <CardInfo>
          <CardNumber>
            <Input
              ref={ref as RefObject<TextInput>}
              value={cardNumber}
              onChangeHandler={setCardNumber}
              label={t('card number')}
              maxLength={19}
              keyboardType={'decimal-pad'}
            />
          </CardNumber>
          <InfoWrapper>
            <Input
              value={date}
              onChangeHandler={setDate}
              label={`${t('mm')}/${t('yy')}`}
              maxLength={5}
              maskFormat="MM/YY"
              maskType="datetime"
              keyboardType={'decimal-pad'}
            />
          </InfoWrapper>
          <InfoWrapper>
            <Input
              value={cvv}
              onChangeHandler={setCvv}
              label={t('cvv')}
              secureTextEntry={true}
              maxLength={3}
              keyboardType={isIOS ? 'number-pad' : undefined}
            />
          </InfoWrapper>
        </CardInfo>
        <Name>
          <Input
            value={name}
            onChangeHandler={setName}
            label={t('name on card')}
            autoCapitalize={AutoCapitalizeType.characters}
          />
        </Name>
      </Content>
    );
  },
);

const CardNumber = styled(View)`
  width: ${widthPercentageToDP(44)};
  margin-bottom: ${heightPercentageToDP(1)};
  margin-right: 5;
`;

const Content = styled(Animated.View)`
  width: ${widthPercentageToDP(91.5)};
  margin: 0 auto;
`;

const CardInfo = styled(View)`
  flex-direction: row;
  width: 100%;
  justify-content: space-between;
  padding-bottom: ${heightPercentageToDP(1)};
`;

const InfoWrapper = styled(View)`
  width: 20%;
  margin-right: 5;
`;

const Name = styled(View)``;
