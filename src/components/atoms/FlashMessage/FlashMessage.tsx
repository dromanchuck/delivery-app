import React from 'react';
import styled from 'styled-components';
import { View, Text } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';

import { getFontFamily } from 'services/FontService';
import { TypesOfMessages } from 'core/types';
import { tapMessage } from 'core/reducers/pushNotificatoinReducer';
import { COLORS } from 'core/constants';

import { TouchableOpacity } from '../TouchableOpacity';

interface IAppMessage {
  type: TypesOfMessages;
  text: string;
  item?: any; //@TODO add types
  title?: string;
}

interface IProps {
  message: IAppMessage;
}

const shadowCard = {
  shadowColor: 'rgb(7, 1, 15)',
  shadowOffset: {
    width: 0,
    height: 16,
  },
  shadowOpacity: 0.16,
  shadowRadius: 32,
  elevation: 4,
};

const colorsOfTypes: { [key: string]: string } = {
  success: '#177C36',
  error: '#D53912',
};

export const FlashMessage = ({ message }: IProps) => {
  const { text, type, item, title } = message;
  const { t } = useTranslation('appMessages');
  const dispatch = useDispatch();

  const onPressMessage = () => {
    dispatch(tapMessage(item));
  };

  return !Boolean(item) ? (
    <>
      <Wrapper style={shadowCard} color={colorsOfTypes[type]}>
        <Message style={{ minHeight: 40, paddingTop: 8 }}>{t(text)}</Message>
      </Wrapper>
    </>
  ) : (
    <Wrapper style={shadowCard} color={colorsOfTypes[type]}>
      <TouchableOpacity onPress={onPressMessage} style={{ padding: 12 }}>
        {title && <Title>{title}</Title>}
        <Message>{text}</Message>
      </TouchableOpacity>
    </Wrapper>
  );
};

interface IWrapper {
  color: string;
}

const Wrapper = styled(View)<IWrapper>`
  align-items: center;
  justify-content: center;
  flex-direction: row;
  background: ${({ color }) => color};
  width: ${wp(100) - 32};
  top: 84;
  left: 16;
`;

const Message = styled(Text)`
  font-size: 16px;
  line-height: 24px;
  padding: 0 12px 8px;
  font-family: ${getFontFamily('AlegreyaSans')};
  width: ${wp(100) - 32};
  color: ${COLORS.eggWhite};
`;

const Title = styled(Text)`
  font-size: 16px;
  line-height: 16px;
  padding: 12px 12px 3px;
  font-family: ${getFontFamily('AlegreyaSans')};
  width: ${wp(100) - 32};
  color: ${COLORS.eggWhite};
  font-weight: 500;
`;
