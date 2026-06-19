import React, { useCallback } from 'react';
import styled from 'styled-components';

import { View, Text, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import BottomSheet from 'reanimated-bottom-sheet';
import { ScrollView } from 'react-native-gesture-handler';

import { getFontFamily } from 'services/FontService';
import { WINDOW_WIDTH, SCREEN_HEIGHT } from 'services/PlatformService';

import { LangMenuRow } from 'molecules';
import { TouchableOpacity } from 'atoms';
import { ILanguage } from 'core/reducers/LanguagesReducer';
import { useBottomSheet, useRemotePromise } from 'hooks';
import { COLORS } from 'core/constants';

interface IProps {
  languages: ILanguage[];
  onChangeLanguage: (chosenLanguage: ILanguage) => void;
  bottomSheetOptions: ReturnType<typeof useBottomSheet>;
}

export const LanguageMenu = ({ languages, onChangeLanguage, bottomSheetOptions }: IProps) => {
  const { t } = useTranslation('settings');
  const { t: tCommon } = useTranslation('common');
  const { hide, background, callbackNode, ref } = bottomSheetOptions;
  const [TransitionEnd, resolve] = useRemotePromise();

  const snapPoint = SCREEN_HEIGHT / 2;

  const onPressChangeLanguage = useCallback(
    (item: ILanguage) => async () => {
      hide();
      await TransitionEnd();
      onChangeLanguage(item);
    },
    [onChangeLanguage],
  );

  const renderContent = () => {
    return (
      <LanguageMenuContainer>
        <SwipeIndicator />
        <Header>
          <HeaderTitleContainer>
            <HeaderTitle>{t('Interface language')}</HeaderTitle>
          </HeaderTitleContainer>
          <CancelButton activeOpacity={0.8} onPress={hide}>
            <CancelButtonText>{tCommon('Cancel')}</CancelButtonText>
          </CancelButton>
        </Header>
        <ScrollView alwaysBounceVertical={false} contentContainerStyle={styles.listContentContainer}>
          {languages.map((item, index) => (
            <LangMenuRow item={item} key={index} onPress={onPressChangeLanguage(item)} />
          ))}
        </ScrollView>
      </LanguageMenuContainer>
    );
  };

  return (
    <>
      {background}
      <BottomSheet
        callbackNode={callbackNode}
        renderContent={renderContent}
        snapPoints={[0, snapPoint]}
        ref={ref}
        initialSnap={0}
        onCloseEnd={resolve}
        enabledInnerScrolling={true}
      />
    </>
  );
};

const LanguageMenuContainer = styled(View)`
  background-color: #eee8d8;
  padding: 12px 0;
  height: 100%;
`;

const CancelButton = styled(TouchableOpacity)`
  align-self: flex-start;
`;

const CancelButtonText = styled(Text)`
  color: ${COLORS.charcoalMedium};
  font-size: 18px;
  line-height: 28px;
  font-family: ${getFontFamily('AlegreyaSans', 400)};
`;

const SwipeIndicator = styled(View)`
  background: #d4cebd;
  border-radius: 100px;
  width: 32px;
  height: 4px;
  position: absolute;
  right: ${WINDOW_WIDTH / 2 - 16};
  top: 4px;
`;

const Header = styled(View)`
  height: 64px;
  padding-left: 17px;
  justify-content: center;
  border-bottom-width: 1px;
  border-bottom-color: #d4cebd;
`;

const HeaderTitleContainer = styled(View)`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  justify-content: center;
  align-items: center;
`;

const HeaderTitle = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 18px;
  color: ${COLORS.charcoal};
`;

const styles = StyleSheet.create({
  listContentContainer: { paddingLeft: 17 },
});
