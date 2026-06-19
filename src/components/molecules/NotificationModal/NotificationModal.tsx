import React, { ReactNode } from 'react';
import styled from 'styled-components';
import { View, Text } from 'react-native';
import Modal from 'react-native-modal';

import { getFontFamily } from 'services/FontService';
import { Icon, EIconsNames } from 'atoms';
import { COLORS } from 'core/constants';

interface IProps {
  isVisible: boolean;
  title?: string;
  text?: string;
  icon?: EIconsNames;
  children?: ReactNode;
  backgroundColor?: string;
  titleColor?: string;
  textColor?: string;
  onClose?: () => void;
}

export const NotificationModal = ({
  title,
  text,
  icon,
  isVisible,
  children,
  onClose,
  backgroundColor = COLORS.eggWhite,
  titleColor = COLORS.charcoal,
  textColor = COLORS.grey,
}: IProps) => {
  return (
    <Modal
      isVisible={isVisible}
      coverScreen={true}
      useNativeDriver={true}
      onBackdropPress={onClose}
      hideModalContentWhileAnimating={true}
      backdropColor={COLORS.backgroundModal}>
      <Wrapper style={{ backgroundColor }}>
        {Boolean(icon) && (
          <IconBox>
            <Icon name={icon as EIconsNames} width={56} height={56} />
          </IconBox>
        )}
        <Title style={{ color: titleColor }}>{title}</Title>
        <SubText style={{ color: textColor }}>{text}</SubText>
        {children && <Buttons>{children}</Buttons>}
      </Wrapper>
    </Modal>
  );
};

const Wrapper = styled(View)`
  height: auto;
  position: absolute;
  left: 50%;
  width: 317px;
  z-index: 100;
  padding: 45px 0 0;
  margin-left: -158.5px;
`;

const Title = styled(Text)`
  font-weight: 500;
  font-size: 24px;
  line-height: 36px;
  text-align: center;
  padding: 0 20px 4px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  align-self: center;
  width: 300;
`;

const SubText = styled(Text)`
  font-size: 16px;
  line-height: 24px;
  padding: 0 20px;
  text-align: center;
  font-family: ${getFontFamily('AlegreyaSans')};
  align-self: center;
`;

const Buttons = styled(View)`
  height: 50px;
  margin-top: 35px;
  flex-direction: row;
  flex: 2;
`;

const IconBox = styled(View)`
  position: absolute;
  margin-top: -28px;
  width: 100%;
  flex-direction: row;
  justify-content: center;
`;
