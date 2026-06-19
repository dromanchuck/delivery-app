import React, { ReactNode, useEffect } from 'react';
import styled from 'styled-components';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { View, Text, SafeAreaView, StatusBar, BackHandler } from 'react-native';

import { getFontFamily } from 'services/FontService';
import { isIOS } from 'services/PlatformService';
import { COLORS } from 'core/constants';
interface IProps {
  icon: ReactNode;
  heading: string;
  text: string;
  children: ReactNode;
}

export const InfoBaseComponent = ({ icon, heading, text, children }: IProps) => {
  useEffect(() => {
    const backAction = () => true;
    BackHandler.addEventListener('hardwareBackPress', backAction);

    return () => BackHandler.addEventListener('hardwareBackPress', backAction);
  }, []);

  return (
    <Container>
      <StatusBar barStyle="dark-content" />
      <View style={{ marginTop: isIOS ? hp(14) : hp(12) }}>{icon}</View>
      <Heading>{heading}</Heading>
      <SubText>{text}</SubText>
      {children}
    </Container>
  );
};

const Container = styled(SafeAreaView)`
  align-items: center;
  flex: 1;
`;

const Heading = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 24px;
  line-height: 36px;
  color: ${COLORS.charcoal};
  margin-top: 34px;
`;

const SubText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoalLight};
  width: 280px;
  text-align: center;
`;
