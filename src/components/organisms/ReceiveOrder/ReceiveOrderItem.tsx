import React, { ReactNode } from 'react';
import { Text, View } from 'react-native';
import styled from 'styled-components';

import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';
import { CheckBox, CheckBoxType, TouchableOpacity } from 'atoms';
import { ScrollView } from 'react-native-gesture-handler';

interface IProps {
  radioText: string;
  checked: boolean;
  description?: string;
  children?: ReactNode;
  experimentalText?: string;
  onPress: () => void;
}

export const ReceiveOrderItem = ({ onPress, checked, radioText, experimentalText, children, description }: IProps) => {
  return (
    <>
      <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
        <RadioContainer>
          <CheckBox type={CheckBoxType.radio} onPress={onPress} checked={checked}>
            <RadioText>{radioText}</RadioText>
            {experimentalText ? (
              <Experimental>
                <ExperimentalText>{experimentalText}</ExperimentalText>
              </Experimental>
            ) : null}
          </CheckBox>
        </RadioContainer>
      </TouchableOpacity>
      {checked ? (
        <CollapsibleWrapper>
          <ScrollWrapper contentContainerStyle={{ paddingBottom: 20 }}>
            <Description>{description}</Description>
            {children}
          </ScrollWrapper>
        </CollapsibleWrapper>
      ) : null}
    </>
  );
};

const RadioText = styled(Text)`
  font-size: 16px;
  line-height: 24px;
  font-family: ${getFontFamily('WorkSans', 700)};
  color: ${COLORS.charcoal};
`;

const RadioContainer = styled(View)`
  padding-left: 16;
  padding-right: 16;
  border-bottom-width: 1;
  border-bottom-color: ${COLORS.divider};
`;

const ExperimentalText = styled(Text)`
  color: ${COLORS.eggWhite};
  text-transform: uppercase;
  font-family: ${getFontFamily('WorkSans', 700)};
`;

const Experimental = styled(View)`
  background: ${COLORS.tabasco};
  padding: 4px 12px;
  margin-left: 8;
`;

const CollapsibleWrapper = styled(View)`
  background: ${COLORS.lightGray};
  width: 100%;
  max-height: 270;
`;

const Description = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoal};
`;

const ScrollWrapper = styled(ScrollView)`
  padding: 24px 16px;
`;
