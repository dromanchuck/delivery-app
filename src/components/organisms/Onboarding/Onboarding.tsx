import React from 'react';
import styled from 'styled-components';

import { Image, SafeAreaView, StatusBar, Text, View } from 'react-native';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { isIOS, SCREEN_HEIGHT } from 'services/PlatformService';

import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';

interface IOnboardingProps {
  icon: HTMLImageElement;
  children: React.ReactNode;
  heading: string;
  text: string;
  activeIndicator: number;
  maxCountIndicators: number;
}

export const Onboarding = ({
  children,
  icon,
  heading,
  text,
  activeIndicator,
  maxCountIndicators,
}: IOnboardingProps) => {
  return (
    <Container>
      <StatusBar barStyle="dark-content" />
      <View style={{ marginTop: isIOS ? hp(9) : hp(7) }}>
        <CustomImage source={icon} />
      </View>
      <Indicators>
        {new Array(maxCountIndicators).fill(0).map((item, index: number) => (
          <Indicator isActive={index === activeIndicator} />
        ))}
      </Indicators>
      <Heading>{heading}</Heading>
      <SubText>{text}</SubText>
      <ButtonContainer>{children}</ButtonContainer>
    </Container>
  );
};

const Container = styled(SafeAreaView)`
  align-items: center;
  flex: 1;
`;

const ButtonContainer = styled(View)`
  position: absolute;
  bottom: ${isIOS ? hp(4) : hp(5)};
  justify-content: space-between;
`;

const CustomImage = styled(Image)`
  width: ${SCREEN_HEIGHT < 740 ? hp(35) * 0.89 : hp(40) * 0.89};
  height: ${SCREEN_HEIGHT < 740 ? hp(35) : hp(40)};
`;

const Indicators = styled(View)`
  flex-direction: row;
  margin-top: 24px;
`;

const Indicator = styled(View)<{ isActive: boolean }>`
  width: 8px;
  height: 8px;
  margin: 0px 4px;
  border-radius: 4px;

  background: ${({ isActive }) => (isActive ? COLORS.charcoal : COLORS.divider)};
`;

const Heading = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 24px;
  line-height: 36px;
  color: ${COLORS.charcoal};
  margin: 32px 0 8px;
`;

const SubText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoalLight};
  max-width: 324px;
  margin: 0 24px;
  text-align: center;
`;
