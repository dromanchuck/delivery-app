import React from 'react';
import styled from 'styled-components';

import { View, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { RectButton } from 'react-native-gesture-handler';

import { Payment, RowDivider } from 'atoms';
import { useOnceCallback } from 'hooks';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';
import { SwipeToDelete } from '../SwipeToDelete';

interface IPaymentListRow {
  lastRow?: boolean;
}

interface IProps extends IPaymentListRow {
  brand: string;
  lastFour: string;
  isDefault: boolean;
  disableDeleting?: boolean;
  hideBrandName?: boolean;
  onPressDelete: () => void;
  updateDefaultCard: () => void;
}

export const PaymentListRow = ({
  brand,
  isDefault,
  onPressDelete,
  updateDefaultCard,
  lastRow,
  lastFour,
  disableDeleting = false,
  hideBrandName,
}: IProps) => {
  const { t } = useTranslation('paymentsMethods');
  const onDeleteHandler = useOnceCallback(onPressDelete);

  return (
    <>
      <SwipeToDelete onPress={onDeleteHandler} disableSwipe={disableDeleting}>
        <RowContainer onPress={updateDefaultCard}>
          <Container>
            <PaymentWrapper lastRow={lastRow}>
              <Payment brand={brand} lastFour={lastFour} hideBrandName={hideBrandName} isActive={isDefault}>
                {isDefault ? <DefaultText>{t('Default')}</DefaultText> : null}
              </Payment>
            </PaymentWrapper>
          </Container>
        </RowContainer>
        <RowDivider />
      </SwipeToDelete>
    </>
  );
};

const RowContainer = styled(RectButton)`
  background-color: ${COLORS.eggWhite};
  margin: 0 16px;
  width: 100%;
  align-self: center;
`;

const PaymentWrapper = styled(View)<IPaymentListRow>`
  height: 79;
  justify-content: center;
  padding-left: 16;
  padding-right: 16;
  flex: 1;
`;

const Container = styled(View)<IPaymentListRow>`
  flex-direction: row;
  justify-content: space-between;
`;

const DefaultText = styled(Text)`
  font-size: 14px;
  line-height: 20px;
  color: ${COLORS.green};
  font-family: ${getFontFamily('AlegreyaSans', 400)};
`;
