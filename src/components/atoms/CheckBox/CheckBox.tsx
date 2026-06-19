import React, { ReactNode } from 'react';
import styled from 'styled-components';
import { ViewProps, StyleProp, View } from 'react-native';
import { CheckBox as CheckBoxComponent } from 'react-native-elements';
import Animated from 'react-native-reanimated';

import { Icon, EIconsNames } from 'atoms/Icon';
import { DotCircle } from './DotCircle';
import { isIOS } from 'services/PlatformService';

export enum CheckBoxType {
  radio = 'radio',
  check = 'check',
}

interface IProps {
  children: ReactNode;
  type: CheckBoxType;
  checked: boolean;
  style?: StyleProp<ViewProps>;
  onPress?: () => void;
}

export const CheckBox = ({ children, type, checked, style, onPress }: IProps) => {
  return (
    <Wrapper style={style}>
      <Container>
        {type === CheckBoxType.radio && <DotCircle checked={checked} />}
        {type === CheckBoxType.check && (
          <CheckBoxComponent
            onPress={isIOS ? onPress : undefined}
            checked={checked}
            checkedIcon={<Icon name={EIconsNames.checkedIcon} width={32} height={32} />}
            uncheckedIcon={<Icon name={EIconsNames.uncheckedIcon} width={32} height={32} />}
            size={32}
            containerStyle={{ marginLeft: 0, paddingLeft: 0, borderRadius: 0 }}
          />
        )}
      </Container>
      {children}
    </Wrapper>
  );
};

const Wrapper = styled(View)`
  flex-direction: row;
  position: relative;
  align-items: center;
`;

const Container = styled(Animated.View)`
  justify-content: center;
  align-items: center;
`;
