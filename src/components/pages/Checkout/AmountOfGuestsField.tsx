import React, { useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View, Text } from 'react-native';
import styled from 'styled-components';
import { useSelector } from 'react-redux';
import { Portal } from 'react-native-paper';

import { CartField } from 'molecules';
import { COLORS } from 'core/constants';
import { Icon, EIconsNames } from 'atoms';
import { getFontFamily } from 'services/FontService';
import { selectAmountOfGuests } from 'core/selectors';
import { AmountOfGuestsMenu } from 'organisms';

export const AmountOfGuestsField = () => {
  const { t } = useTranslation('cart');
  const amountOfGuests = useSelector(selectAmountOfGuests);
  const amountOfGuestsRef = useRef(null);

  const onPress = useCallback(() => {
    amountOfGuestsRef?.current?.show();
  }, [amountOfGuestsRef]);

  return (
    <>
      <CartField
        title={t('Amount of guests')}
        iconName={EIconsNames.persons}
        iconSize={{ width: 24, height: 24 }}
        titleStyle={styles.title}
        style={styles.container}
        onPress={onPress}
        hideDivider={true}
        rightChild={
          <RightBlock>
            <View>
              <Amount>{amountOfGuests}</Amount>
            </View>
            <ArrowWrapper>
              <Icon name={EIconsNames.rightArrow} width={8} height={14} />
            </ArrowWrapper>
          </RightBlock>
        }
      />
      <Portal>
        <AmountOfGuestsMenu ref={amountOfGuestsRef} />
      </Portal>
    </>
  );
};

const styles = StyleSheet.create({
  title: {
    color: COLORS.eggWhite,
  },
  container: {
    backgroundColor: COLORS.charcoal,
  },
});

const RightBlock = styled(View)`
  flex-direction: row;
`;

const ArrowWrapper = styled(View)`
  align-items: center;
  justify-content: center;
  margin-left: 26;
`;

const Amount = styled(Text)`
  font-size: 28px;
  line-height: 28px;
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  color: ${COLORS.eggWhite};
`;
