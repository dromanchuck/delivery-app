import React from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';

import { View, Text } from 'react-native';
import { EIconsNames, Icon, TouchableOpacity } from 'atoms';
import { getFontFamily } from 'services/FontService';
import { ILanguage } from 'core/reducers/LanguagesReducer';

interface IProps {
  item: ILanguage;
  onPress: () => void;
}

export const LangMenuRow = ({ item: { title, translationKey, isActive }, onPress }: IProps) => {
  const { t } = useTranslation('settings');
  return (
    <LangMenuRowContainer activeOpacity={0.8} onPress={onPress}>
      <LangInfo>
        <LangName>{t(title)}</LangName>
        <LangText>{t(translationKey)}</LangText>
      </LangInfo>
      {isActive && <Icon color="#D53912" name={EIconsNames.checked} width={11} height={9} />}
    </LangMenuRowContainer>
  );
};

const LangMenuRowContainer = styled(TouchableOpacity)`
  flex-direction: row;
  padding: 16px 20px 16px 0;
  align-items: center;
  border-bottom-width: 1px;
  border-bottom-color: #d4cebd;
  justify-content: space-between;
`;

const CheckBox = styled(View)`
  position: absolute;
  right: 6;
`;
const LangInfo = styled(View)``;

const SettingsInfo = styled(View)``;

const LangName = styled(Text)`
  font-family: ${getFontFamily('text', 'regular')};
  font-size: 18px;
  line-height: 28px;
  color: #241f21;
`;

const LangText = styled(Text)`
  font-family: ${getFontFamily('text', 'regular')};
  font-size: 14px;
  line-height: 20px;
  color: #ed9d89;
`;
