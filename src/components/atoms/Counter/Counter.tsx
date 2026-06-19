import React, { memo } from 'react';
import styled from 'styled-components';

import { View, Text, StyleProp, TextStyle, ViewStyle } from 'react-native';

import { Icon, EIconsNames } from 'atoms/Icon';
import { RectButton } from 'atoms';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';

export interface ICounter {
  quantity: number;
  isIncrementDisabled?: boolean;
  rightButtonStyle?: StyleProp<ViewStyle>;
  leftButtonStyle?: StyleProp<ViewStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  leftIconWhite?: boolean;
  hideLeftBtn?: boolean;
  rightIconWhite?: boolean;
  decrementScore: () => void;
  incrementScore: () => void;
  countStyle?: StyleProp<TextStyle>;
  isCart?: boolean;
}

export const Counter = memo(
  ({
    quantity,
    decrementScore,
    incrementScore,
    isIncrementDisabled,
    rightButtonStyle,
    leftButtonStyle,
    containerStyle,
    leftIconWhite,
    rightIconWhite,
    hideLeftBtn = true,
    countStyle,
  }: ICounter) => {
    const defaultStyle = { padding: 13 };

    return (
      <Container style={containerStyle}>
        {quantity > 0 || !hideLeftBtn ? (
          <>
            <RectButton onPress={decrementScore} activeOpacity={0.8}>
              <Button style={[defaultStyle, leftButtonStyle]}>
                <Icon name={leftIconWhite ? EIconsNames.minusWhite : EIconsNames.minus} width={14} height={14} />
              </Button>
            </RectButton>
            <Score style={countStyle}>{quantity}</Score>
          </>
        ) : null}
        <View>
          <RectButton onPress={!isIncrementDisabled ? incrementScore : () => {}} activeOpacity={0.8}>
            <Button style={[defaultStyle, rightButtonStyle]}>
              <Icon name={rightIconWhite ? EIconsNames.plusWhite : EIconsNames.plus} width={14} height={14} />
            </Button>
          </RectButton>
        </View>
      </Container>
    );
  },
);

const Container = styled(View)`
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
`;

const Button = styled(View)`
  border: 1px solid ${COLORS.charcoalLight};
`;

const Score = styled(Text)`
  padding: 8px;
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('WorkSans', 700)};
  font-size: 16px;
  line-height: 20px;
`;
