import React, { memo } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styled from 'styled-components';

import { useTranslation } from 'react-i18next';
import { showMessage } from 'react-native-messages';
import Clipboard from '@react-native-community/clipboard';

import { Icon, EIconsNames } from 'atoms';
import { TypesOfMessages } from 'core/types';
import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';
import { flashMessageService } from 'services/FlashMessageService';

interface IProps {
  code: string;
}

export const RecommendCode = memo(({ code = 'delivery-app.xyz/yUasx87ax' }: IProps) => {
  const { t } = useTranslation('recommendProvider');

  const showToast = () => {
    Clipboard.setString(code);

    flashMessageService.showSuccessMessage({ text: t('The Link has been copied') });
  };

  return (
    <Wrapper>
      <LinkBtn>
        <CustomLink>{code}</CustomLink>
        <IconBtn onPress={showToast}>
          <Icon name={EIconsNames.copyIcon} width={20} height={20} />
        </IconBtn>
      </LinkBtn>
      <GreyText>{t('This is your recommendation link for this shop')}</GreyText>
    </Wrapper>
  );
});

const Wrapper = styled(View)`
  margin-bottom: 24;
`;

const CustomLink = styled(Text)`
  color: ${COLORS.eggWhite};
  padding-right: 30px;
  font-size: 16px;
  line-height: 24px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
`;

const GreyText = styled(Text)`
  color: ${COLORS.eggWhite};
  margin-bottom: 16px;
  font-size: 14px;
  line-height: 20px;
  font-family: ${getFontFamily('AlegreyaSans')};
`;

const LinkBtn = styled(View)`
  margin-bottom: 16px;
  flex-direction: row;
  align-items: center;
  border-width: 1px;
  padding: 8px 16px;
  border-color: ${COLORS.charcoalMedium};
`;

const IconBtn = styled(TouchableOpacity)`
  width: 24px;
  position: absolute;
  right: 14;
`;
