import React, { useState, ReactNode, memo, useCallback, useEffect, useContext } from 'react';
import { View } from 'react-native';
import styled from 'styled-components';
import Animated from 'react-native-reanimated';

import { TouchableOpacity, EIconsNames, Icon } from 'atoms';
import { SectionTitle } from './SectionTitle';
import { COLORS } from 'core/constants';
import { ProductDetailsContext } from 'pages/Product/Product';
import { Collapsible } from './Collapsible';

interface IProps {
  index: number;
  title: string;
  children: ReactNode;
  message: string;
  isRequired: boolean;
  length: number;
  isValid: boolean;
  highlightTitle: boolean;
  scale?: Animated.Node<number>;
}

export const ModificationAccordion = memo(
  ({ index, title, children, message, isRequired, isValid, highlightTitle }: IProps) => {
    const [isOpened, setOpen] = useState(index === 1);
    const togglAccordion = useCallback(() => setOpen(!isOpened), [isOpened]);
    const { showRequired } = useContext(ProductDetailsContext);

    useEffect(() => {
      if (showRequired && !isValid && !isOpened && isRequired) {
        setOpen(true);
      }
    }, [showRequired, setOpen]);

    return (
      <Wrapper style={{ elevation: 20 }}>
        <Head onPress={togglAccordion} activeOpacity={0.9} style={{ borderBottomWidth: isOpened ? 1 : 0 }}>
          <SectionTitle
            message={message}
            isRequired={isRequired}
            isValid={isValid}
            highlightTitle={highlightTitle}
            showRequired={showRequired}>
            {title}
          </SectionTitle>

          <IconWrapper>
            {isOpened ? (
              <Icon name={EIconsNames.topArrow} width={20} height={20} />
            ) : (
              <Icon name={EIconsNames.bottomArrowGrey} width={20} height={20} />
            )}
          </IconWrapper>
        </Head>
        <Collapsible collapsed={!isOpened}>{children}</Collapsible>
      </Wrapper>
    );
  },
);

const Head = styled(TouchableOpacity)`
  flex-direction: row;
  align-items: center;
  padding: 20px;
  z-index: 100;
  background: ${COLORS.charcoal};
`;

const Wrapper = styled(View)``;

const IconWrapper = styled(Animated.View)`
  position: absolute;
  right: 20;
`;
