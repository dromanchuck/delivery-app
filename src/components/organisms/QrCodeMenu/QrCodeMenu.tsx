import React from 'react';
import styled from 'styled-components';

import { View, Text, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import BottomSheet from 'reanimated-bottom-sheet';

import { getFontFamily } from 'services/FontService';
import QRCode from 'react-native-qrcode-svg';
import { TouchableOpacity, Icon, EIconsNames, Button, EButtonTheme } from 'atoms';
import { useBottomSheet } from 'hooks';
import { COLORS } from 'core/constants';
interface IProps {
  url: string;
  bottomOffset: number;
  bottomSheetOptions: ReturnType<typeof useBottomSheet>;
  code: string;
  isPaymentMethodAdded: boolean;
  onAddPaymentPress: () => void;
}

export const QrCodeMenu = ({
  url,
  bottomSheetOptions,
  bottomOffset,
  code,
  isPaymentMethodAdded,
  onAddPaymentPress,
}: IProps) => {
  const { t } = useTranslation('vessels');

  const { hide, background, callbackNode, ref } = bottomSheetOptions;

  const renderContent = () => {
    return (
      <Container>
        <SwipeIndicator />
        <Header>
          <HeaderTitleContainer>
            <HeaderTitle>{t('Your QR Code')}</HeaderTitle>
          </HeaderTitleContainer>
          <CancelButton activeOpacity={0.8} onPress={hide}>
            <CancelButtonText>{t('Cancel')}</CancelButtonText>
          </CancelButton>
        </Header>
        <Content>
          {isPaymentMethodAdded ? (
            <>
              <QRCode backgroundColor={COLORS.charcoal} color={COLORS.eggWhite} size={233} value={url} />
              <ContentTitle>{code}</ContentTitle>
              <ContentSubtitle>
                {t('Show this code to the shop employee, when you rent Delivery-Appreusable dishes')}
              </ContentSubtitle>
            </>
          ) : (
            <>
              <Icon name={EIconsNames.card} width={116} height={99} />
              <PaymentContentTitle>{t('Great, that you want to use reusable dishes')}</PaymentContentTitle>
              <PayymentContentSubtitle>
                {t('Please add a payment method as security for the dish rental')}
              </PayymentContentSubtitle>
              <Button
                containerStyle={styles.button}
                text={t('ADD PAYMENT METHOD')}
                onPress={() => {
                  onAddPaymentPress();
                  hide();
                }}
                theme={EButtonTheme.red}
              />
            </>
          )}
        </Content>
      </Container>
    );
  };

  return (
    <>
      {background}
      <BottomSheet
        callbackNode={callbackNode}
        renderContent={renderContent}
        snapPoints={[0, 485 + bottomOffset]}
        ref={ref}
        initialSnap={0}
        enabledInnerScrolling={true}
      />
    </>
  );
};

const Container = styled(View)`
  background-color: ${COLORS.charcoal};
  height: 100%;
`;

const SwipeIndicator = styled(View)`
  background: ${COLORS.charcoalMedium};
  border-radius: 100px;
  width: 32px;
  height: 4px;
  margin-top: 6px;
  align-self: center;
`;

const CancelButton = styled(TouchableOpacity)`
  align-self: flex-start;
  padding-left: 16px;
`;

const CancelButtonText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  font-size: 18px;
  line-height: 28px;
  color: ${COLORS.charcoalLight};
`;

const Header = styled(View)`
  height: 54px;
  justify-content: center;
  border-bottom-width: 1px;
  border-bottom-color: ${COLORS.charcoalMedium};
`;

const HeaderTitleContainer = styled(View)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  justify-content: center;
  align-items: center;
`;

const HeaderTitle = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-size: 18px;
  font-weight: 800;
  line-height: 28px;
  color: ${COLORS.eggWhite};
`;

const Content = styled(View)`
  flex: 1;
  align-items: center;
  padding-top: 48;
`;

const ContentTitle = styled(Text)`
  font-family: ${getFontFamily('WorkSans')};
  font-size: 36px;
  font-weight: 800;
  line-height: 48px;
  color: ${COLORS.eggWhite};
  margin-top: 30px;
`;

const ContentSubtitle = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.eggWhite};
  margin-top: 4px;
  text-align: center;
  padding: 0 45px;
`;

const PaymentContentTitle = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 24px;
  line-height: 36px;
  color: ${COLORS.eggWhite};
  margin-top: 33px;
  padding: 0 45px;
  text-align: center;
`;

const PayymentContentSubtitle = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans')};
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.eggWhite};
  margin-top: 4px;
  text-align: center;
  padding: 0 45px;
`;

const styles = StyleSheet.create({
  button: { width: undefined, marginHorizontal: 16, marginTop: 47, alignSelf: 'stretch' },
});
