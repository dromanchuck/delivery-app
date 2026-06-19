import React, { memo } from 'react';
import { View, Text } from 'react-native';
import styled from 'styled-components';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

import { Icon, EIconsNames } from 'atoms';
import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

interface IProps {
  title: string;
  subTitle: string;
  text: string;
  value: number;
  currency: string;
}

export const RecommendCardBanner = memo(({ title, subTitle, text, value }: IProps) => {
  return (
    <Wrapper>
      <Info>
        <Title>{title}</Title>
        <SubTitle>{subTitle}</SubTitle>
        <IconBox>
          <IconBoxValue>{Number(value).toFixed(2)}</IconBoxValue>
          <Icon name={EIconsNames.euroCoin} width={15} height={18} />
        </IconBox>
        <BannerText>{text}</BannerText>
      </Info>
    </Wrapper>
  );
});

const Wrapper = styled(View)`
  width: 100%;
  background: ${COLORS.eggWhite};
  margin-bottom: 0px;
  align-self: center;
  padding: 24px;
`;

const Info = styled(View)`
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const Title = styled(Text)`
  color: ${COLORS.charcoal};
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  text-align: center;
  padding-bottom: 8px;
  font-size: 24px;
  line-height: 36px;
`;

const BannerText = styled(Text)`
  text-align: center;
  color: ${COLORS.charcoalLight};
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  font-size: 14px;
  line-height: 20px;
`;

const IconBox = styled(View)`
  background: ${COLORS.saffron};
  padding: 7px 8px;
  margin: 16px 0;
  flex-direction: row;
  align-items: center;
`;

const SubTitle = styled(Text)`
  font-size: 16px;
  line-height: 24px;
  text-align: center;
  color: ${COLORS.charcoal};
  font-family: ${getFontFamily('AlegreyaSans', 400)};
`;

const IconBoxValue = styled(Text)`
  text-align: center;
  letter-spacing: 0.22px;
  color: ${COLORS.charcoal};
  margin-right: 8px;
  font-size: 24px;
  line-height: 32px;
  font-family: ${getFontFamily('WorkSans', 700)};
`;
