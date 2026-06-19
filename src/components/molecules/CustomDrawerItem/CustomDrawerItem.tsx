import React, { ReactNode } from 'react';
import styled from 'styled-components';

import { View, Text } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';
import { Icon, EIconsNames } from 'atoms';
import { useTranslation } from 'react-i18next';

interface IProps {
  label: string;
  icon?: ReactNode;
  extraIcon?: ReactNode;
  onPress: () => void;
  showNewLabel?: boolean;
}

export const CustomDrawerItem = ({ icon, label, extraIcon, onPress, showNewLabel }: IProps) => {
  const { t } = useTranslation('userMenu');
  return (
    <ItemContainer onPress={onPress} activeOpacity={0.8}>
      <ItemIconContainer>{icon}</ItemIconContainer>
      <ItemLabelContainer>
        <ItemLabelText>{label}</ItemLabelText>
      </ItemLabelContainer>
      <ItemExtraIconContainer>{extraIcon}</ItemExtraIconContainer>
      {showNewLabel ? (
        <NewLabelContainer>
          <Icon name={EIconsNames.newLabelDrawer} width={62} height={24} />
          <NewLabelTextContainer>
            <NewLabel>{t('NEW')}</NewLabel>
          </NewLabelTextContainer>
        </NewLabelContainer>
      ) : null}
    </ItemContainer>
  );
};

const ItemContainer = styled(TouchableOpacity)`
  flex-direction: row;
  align-items: center;
  margin: 0 16px;
  padding: 14px 0;
`;

const ItemIconContainer = styled(View)`
  width: 24px;
  height: 24px;
  margin-right: 10px;
  margin-left: 2px;
`;

const ItemLabelContainer = styled(View)``;
const ItemLabelText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 18px;
  line-height: 28px;
  color: ${COLORS.charcoal};
`;

const ItemExtraIconContainer = styled(View)`
  position: absolute;
  right: 0;
`;

const NewLabelContainer = styled(View)`
  margin-left: auto;
`;

const NewLabelTextContainer = styled(View)`
  position: absolute;
  top: 0;
  left: 10;
  bottom: 0;
  right: 0;
  justify-content: center;
  align-items: center;
`;
const NewLabel = styled(Text)`
  font-family: ${getFontFamily('WorkSans', 800)};
  font-size: 12px;
  line-height: 16px;
  color: ${COLORS.eggWhite};
`;
