import React, { ReactNode } from 'react';
import { View, Share, Alert, Text } from 'react-native';

import styled from 'styled-components';
import Image from 'react-native-fast-image';
import { ScrollView, TouchableOpacity } from 'react-native-gesture-handler';

import { isIOS, SCREEN_WIDTH } from 'services/PlatformService';
import { getFontFamily } from 'services/FontService';

import { Share as ShareComponent } from './Share';
import { useDarkStatusBar, useLightStatusBar } from 'hooks';
import { COLORS } from 'core/constants';

const ratio = 320 / 375;
const width = SCREEN_WIDTH;
const height = SCREEN_WIDTH * ratio;

interface IProps {
  route: { params: IWidget };
}

export interface IWidget {
  title: string;
  description: string;
  image: any;
  color: string;
  unit: string;
  value: string | number;
  shareText?: string;
  fullWidthImage?: boolean;
  children?: ReactNode;
}

export const Widget = ({ route }: IProps) => {
  return <WidgetComponent {...route?.params} />;
};

export const WidgetComponent = ({
  description,
  value,
  unit,
  color,
  title,
  image,
  shareText,
  fullWidthImage = true,
  children,
}: IWidget) => {
  const shareApp = shareText
    ? async () => {
        try {
          await Share.share({
            message: shareText,
          });
        } catch (error) {
          Alert.alert(error.message);
        }
      }
    : null;

  if (color === COLORS.charcoal && isIOS) {
    useDarkStatusBar();
  } else {
    useLightStatusBar();
  }

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 20, paddingTop: 60 }}>
      <Container style={{ paddingBottom: title === 'Tips' || title === 'Trinkgeld' ? 60 : 0 }}>
        <WidgetImage source={image} fullWidthImage={fullWidthImage} />

        <Value style={{ color }}>
          {value}
          {<Unit style={{ color }}>{unit}</Unit>}
        </Value>
        <Title style={{ color }}>{title}</Title>
        <Description style={{ color }}>{description}</Description>

        {shareApp ? (
          <ShareTouchable activeOpacity={0.7} onPress={shareApp}>
            <ShareComponent color={color} />
          </ShareTouchable>
        ) : null}
        {children}
      </Container>
    </ScrollView>
  );
};

const WidgetImage = styled(Image)<{ fullWidthImage: boolean }>`
  width: ${({ fullWidthImage }) => (fullWidthImage ? width : width - 40)};
  height: ${({ fullWidthImage }) => (fullWidthImage ? height : height - 30)};
`;

const Container = styled(View)`
  align-items: center;
`;

const ShareTouchable = styled(TouchableOpacity)``;

const Value = styled(Text)`
  font-family: ${getFontFamily('WorkSans')};
  font-size: 64px;
`;

const Unit = styled(Value)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 40px;
`;

const Title = styled(Text)`
  font-size: 24px;
  line-height: 36px;
  font-family: ${getFontFamily('WorkSans')};
  margin-bottom: 16;
`;

const Description = styled(Text)`
  font-size: 16px;
  line-height: 24px;
  font-family: ${getFontFamily('AlegreyaSans')};
  padding-left: 25;
  padding-right: 25;
  text-align: center;
  margin-bottom: 18;
`;
