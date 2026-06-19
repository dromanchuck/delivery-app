import React from 'react';
import styled from 'styled-components';

import { View, Text, TouchableOpacity } from 'react-native';
import { EIconsNames, Icon } from 'atoms';
import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

interface IProps {
  image: EIconsNames;
  imageWidth: number;
  imageHeight: number;
  text: string;
  onClose: () => void;
  onPressPopUp: () => void;
}

export const PopUp = ({ image, imageWidth, imageHeight, text, onClose, onPressPopUp }: IProps) => (
  <PopUpContainer onPress={onPressPopUp} activeOpacity={0.9}>
    <CloseBtn onPress={onClose}>
      <Icon name={EIconsNames.closeBlack} width={12} height={12} />
    </CloseBtn>
    <PopUpImage>
      <Icon name={image} width={imageWidth} height={imageHeight} />
    </PopUpImage>
    <PopUpText>{text}</PopUpText>
  </PopUpContainer>
);

const PopUpContainer = styled(TouchableOpacity)`
  width: 317px;
  padding: 48px 20px 47px;
  background-color: ${COLORS.eggWhite};
  align-items: center;
`;

const CloseBtn = styled(TouchableOpacity)`
  width: 24px;
  height: 24px;
  align-items: center;
  justify-content: center;
  position: absolute;
  right: 16;
  top: 16;
`;

const PopUpText = styled(Text)`
  margin-top: 24px;
  font-family: ${getFontFamily('AlegreyaSans')};
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoal};
  font-style: normal;
  font-weight: normal;
  text-align: center;
`;

const PopUpImage = styled(View)``;
