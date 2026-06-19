import React, { ReactNode } from 'react';
import styled from 'styled-components';
import { View, Text, StyleProp, TextStyle, ViewStyle, TouchableOpacity } from 'react-native';

import { Icon, EIconsNames, RowDivider, RectButton } from 'atoms';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';

interface IIconSize {
  width: number;
  height: number;
}

interface IProps {
  title: string;
  subtitle?: string;
  iconName?: EIconsNames;
  hideDivider?: boolean;
  children?: ReactNode;
  titleIcon?: ReactNode;
  rightChild?: ReactNode;
  titleStyle?: StyleProp<TextStyle>;
  subtitleStyle?: StyleProp<TextStyle>;
  iconSize?: IIconSize;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  iconColor?: string;
  dividerColor?: string;
  useNativeDriver?: boolean;
}

export const CartField = ({
  iconName,
  title,
  subtitle,
  children,
  titleIcon,
  hideDivider = false,
  rightChild,
  titleStyle,
  subtitleStyle,
  iconSize,
  style,
  onPress,
  iconColor,
  dividerColor,
  useNativeDriver = true,
}: IProps) => {
  const Touchable = useNativeDriver ? Container : TouchableWrapper;

  return (
    <>
      <Touchable onPress={onPress} style={style} activeOpacity={0.8}>
        <IconWrapper>
          {children || (
            <Icon color={iconColor} name={iconName} width={iconSize?.width || 20} height={iconSize?.height || 14} />
          )}
        </IconWrapper>
        <Wrapper>
          <TextBlock>
            <TitleWrapper>
              {titleIcon && <TitleIcon>{titleIcon}</TitleIcon>}
              <Title style={titleStyle}>{title}</Title>
            </TitleWrapper>
            {subtitle ? <SubTitle style={subtitleStyle}>{subtitle}</SubTitle> : null}
          </TextBlock>
          <Arrow>{rightChild || <Icon name={EIconsNames.rightArrowBlack} width={8} height={14} />}</Arrow>
        </Wrapper>
        {!hideDivider && <RowDivider background={dividerColor} />}
      </Touchable>
    </>
  );
};

const IconWrapper = styled(View)`
  width: 72;
  align-items: center;
`;

const TouchableWrapper = styled(TouchableOpacity)`
  flex-direction: row;
  align-items: center;
  padding-top: 16;
  padding-bottom: 16;
  padding-right: 16;
`;

const Container = styled(RectButton)`
  flex-direction: row;
  align-items: center;
  padding-top: 16;
  padding-bottom: 16;
  padding-right: 16;
`;

const TextBlock = styled(View)`
  flex: 1;
`;

const Title = styled(Text)`
  font-size: 18px;
  line-height: 28px;
  color: ${COLORS.charcoal};
  font-family: ${getFontFamily('AlegreyaSans', 700)};
`;

const SubTitle = styled(Text)`
  font-size: 14px;
  line-height: 20px;
  color: ${COLORS.charcoalLight};
  font-family: ${getFontFamily('AlegreyaSans', 400)};
`;

const TitleWrapper = styled(View)`
  flex-direction: row;
  align-items: center;
`;

const TitleIcon = styled(View)`
  margin-right: 5;
  align-items: center;
  align-self: center;
`;

const Arrow = styled(View)`
  align-items: center;
  justify-content: center;
`;

const Wrapper = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  flex: 1;
`;
