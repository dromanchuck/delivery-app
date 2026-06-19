import React, { memo, useCallback, ReactElement, useState, useMemo } from 'react';
import { View, Text, ViewStyle, StyleProp, TouchableOpacity, Animated, EasingNode } from 'react-native';
import { getFontFamily } from 'services/FontService';
import styled, { FlattenSimpleInterpolation } from 'styled-components';
import Collapsible from 'react-native-collapsible';

import { EIconsNames, Icon } from 'atoms/Icon';
import { COLORS } from 'core/constants';

interface Props {
  titleStyles?: FlattenSimpleInterpolation;
  headerContainerStyle?: FlattenSimpleInterpolation;
  subtitleStyles?: FlattenSimpleInterpolation;
  leftElementContainerStyles?: FlattenSimpleInterpolation;
  title?: string | ReactElement;
  subtitle?: string | ReactElement;
  className?: string;
  leftElement?: ReactElement | null;
  rightElement?: ReactElement;
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  isCollapsible?: boolean;
  divider?: boolean;
  isLast?: boolean;
  isFirst?: boolean;
  isSingle?: boolean;
}

export const ListItem = memo(
  ({
    headerContainerStyle,
    titleStyles,
    subtitleStyles,
    title,
    subtitle,
    style,
    leftElement,
    rightElement,
    leftElementContainerStyles,
    children,
    isCollapsible = false,
    divider = false,
    isLast = false,
    isFirst = false,
    isSingle = false,
  }: Props) => {
    const [isCollapsed, setIsCollapsed] = useState(true);
    const animatedValue = useMemo(() => new Animated.Value(0), []);

    const animate = useCallback(
      toValue => {
        Animated.timing(animatedValue, {
          toValue: toValue,
          duration: 300,
          easing: EasingNode.inOut(EasingNode.ease),
          useNativeDriver: true,
        }).start();
      },
      [animatedValue],
    );

    const opacity = useMemo(() => {
      return animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [0.5, 1],
      });
    }, [animatedValue]);

    const dividerOpacity = useMemo(() => {
      return animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 1],
      });
    }, [animatedValue]);

    const rotate = useMemo(() => {
      return animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: ['180deg', '0deg'],
      });
    }, [animatedValue]);

    const renderLeftElement = useCallback(() => {
      return leftElement ? (
        <LeftElementContainer leftElementContainerStyles={leftElementContainerStyles}>
          {leftElement}
        </LeftElementContainer>
      ) : null;
    }, [leftElement, leftElementContainerStyles]);

    const renderRightElement = useCallback(() => {
      if (isCollapsible) {
        return (
          <Animated.View style={{ opacity: opacity, transform: [{ rotate: rotate }] }}>
            <Icon name={EIconsNames.topArrow} width={14} height={8} />
          </Animated.View>
        );
      }
      return rightElement || null;
    }, [isCollapsible, opacity, rightElement, rotate]);

    const renderTitle = useCallback(() => {
      if (!title) {
        return null;
      }
      if (typeof title === 'string') {
        return <Title titleStyles={titleStyles}>{title}</Title>;
      }

      return title;
    }, [title, titleStyles]);

    const renderSubtitle = useCallback(() => {
      if (!subtitle) {
        return null;
      }
      if (typeof subtitle === 'string') {
        return <Subtitle subtitleStyles={subtitleStyles}>{subtitle}</Subtitle>;
      }

      return subtitle;
    }, [subtitle, subtitleStyles]);

    const toggleCollapsed = useCallback(() => {
      setIsCollapsed(prev => {
        animate(prev ? 1 : 0);
        return !prev;
      });
    }, [animate]);

    return (
      <Container isFirst={isFirst} isLast={isLast} isSingle={isSingle} style={style}>
        <Header
          headerContainerStyle={headerContainerStyle}
          activeOpacity={1}
          disabled={!isCollapsible}
          onPress={toggleCollapsed}>
          {renderLeftElement()}
          <TextContainer>
            {renderTitle()}
            {renderSubtitle()}
          </TextContainer>
          {renderRightElement()}
        </Header>
        {divider ? <Divider /> : null}
        {isCollapsible && children ? (
          <>
            <Collapsible align="bottom" collapsed={isCollapsed}>
              <>
                {children}
                {divider ? <DividerForCollapsed style={{ opacity: dividerOpacity }} /> : null}
              </>
            </Collapsible>
          </>
        ) : null}
        {!isCollapsible && children}
      </Container>
    );
  },
);

const Header = styled(TouchableOpacity)<{ headerContainerStyle?: FlattenSimpleInterpolation }>`
  flex-direction: row;
  align-items: center;
  padding: 16px;
  ${({ headerContainerStyle }) => headerContainerStyle}
`;

const Container = styled(View)<{ isSingle: boolean; isFirst: boolean; isLast: boolean }>`
  overflow: hidden;
  background-color: ${COLORS.charcoal};
`;

const LeftElementContainer = styled(View)<{ leftElementContainerStyles?: FlattenSimpleInterpolation }>`
  margin-right: 16px;
  ${({ leftElementContainerStyles }) => leftElementContainerStyles}
`;

const TextContainer = styled(View)`
  flex-direction: column;
  margin-right: auto;
`;

const Title = styled(Text)<{ titleStyles?: FlattenSimpleInterpolation }>`
  color: ${COLORS.eggWhite};
  font-size: 16px;
  line-height: 20px;
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  letter-spacing: 0.4px;
  text-transform: uppercase;
  flex-wrap: wrap;

  ${({ titleStyles }) => titleStyles};
`;

const Subtitle = styled(Text)<{ subtitleStyles?: FlattenSimpleInterpolation }>`
  color: ${COLORS.eggWhite};
  font-size: 16px;
  line-height: 20px;
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  margin-top: 3px;
  ${({ subtitleStyles }) => subtitleStyles}
`;

const Divider = styled(View)`
  height: 1px;
  background-color: ${COLORS.charcoalMedium};
  margin-left: 16px;
`;

const DividerForCollapsed = styled(Animated.View)`
  height: 1px;
  background-color: ${COLORS.charcoalMedium};
`;
