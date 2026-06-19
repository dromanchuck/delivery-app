import React, { memo } from 'react';
import { View, Text, Switch } from 'react-native';
import styled from 'styled-components';
import { widthPercentageToDP as wp, heightPercentageToDP, widthPercentageToDP } from 'react-native-responsive-screen';

interface IProps {
  isActive: boolean;
  text: string;
  onChange: (flag: boolean) => void;
}

export const LayoutSwitch = memo(({ isActive, text, onChange }: IProps) => {
  const changeSwitch = (flag: boolean) => {
    onChange(flag);
  };

  return (
    <Layout>
      <LayoutText>{text}</LayoutText>
      <SwitchBox>
        <Switch
          value={isActive}
          onValueChange={changeSwitch}
          trackColor={{ false: '#afafaf', true: '#FDB12E' }}
          thumbColor={'#fff'}
          style={{ width: widthPercentageToDP(8), marginLeft: widthPercentageToDP(-4) }}
        />
      </SwitchBox>
    </Layout>
  );
});

const Layout = styled(View)`
  flex-direction: row;
  width: 100%;
  justify-content: space-between;
  padding-bottom: 20px;
  width: ${widthPercentageToDP(100) - 32};
  align-items: center;
`;

const LayoutText = styled(Text)`
  font-size: 16px;
  line-height: 20px;
  width: ${widthPercentageToDP(80) - 32};
`;

const SwitchBox = styled(View)`
  width: ${widthPercentageToDP(10)};
`;
