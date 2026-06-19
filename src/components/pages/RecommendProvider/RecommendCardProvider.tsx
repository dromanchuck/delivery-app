import React, { memo } from 'react';
import { View, Text } from 'react-native';
import styled from 'styled-components';

import { Icon, EIconsNames } from 'atoms';
import { getFontFamily } from 'services/FontService';
import { useTranslation } from 'react-i18next';
import { IProvider } from 'core';
import { ColorModes, Tags } from 'molecules/Tags/Tags';
import { COLORS } from 'core/constants';

interface IProps {
  shop?: IProvider;
}

export const RecommendCardProvider = memo(({ shop }: IProps) => {
  const { t } = useTranslation('recommendProvider');

  return (
    <Wrapper>
      <View>
        <IconBox>
          <Icon name={EIconsNames.recommendedProvider} width={215} height={150} />
        </IconBox>
      </View>
      <Info>
        <Name>{shop ? shop.name : t('New shop')}</Name>
        <Status>
          <TimeWrapper>
            <Time>{t('Not yet on Julienne')} </Time>
          </TimeWrapper>
          {shop && (
            <StatusWrapper>
              <StatusInfo>{shop.address}</StatusInfo>
            </StatusWrapper>
          )}
          {shop && (
            <TagsWR>
              <Tags likes={shop.likes} distance={shop.distance} colorMode={ColorModes.light} isDarkLike={true} />
            </TagsWR>
          )}
        </Status>
      </Info>
    </Wrapper>
  );
});

const Wrapper = styled(View)`
  width: 100%;
  align-self: center;
  background-color: ${COLORS.tabasco};
  padding-bottom: 32px;
`;

const Info = styled(View)`
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-top: 16px;
`;

const Name = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  color: ${COLORS.eggWhite};
  font-size: 36px;
  line-height: 48px;
`;

const Status = styled(View)`
  align-items: center;
`;

const Time = styled(Text)`
  color: ${COLORS.charcoal};
  font-size: 12px;
  line-height: 16px;

  font-family: ${getFontFamily('WorkSans', 700)};
  text-transform: uppercase;
`;

const StatusInfo = styled(Text)`
  color: ${COLORS.tabascoDark};
  text-align: center;
  font-size: 16px;
  line-height: 20px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  padding: 0 30px;
`;

const IconBox = styled(View)`
  align-items: center;
  justify-content: center;
`;

const TagsWR = styled(View)`
  align-items: center;
  margin-top: 5;
  margin-left: 16;
`;

const TimeWrapper = styled(View)`
  margin-top: 12px;
  padding: 4px 12px;
  background: ${COLORS.saffron};
  align-items: center;
`;

const StatusWrapper = styled(View)`
  margin-top: 16px;
`;
