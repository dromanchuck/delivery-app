import React from 'react';
import styled from 'styled-components';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { CartField } from 'molecules';
import { Icon, EIconsNames } from 'atoms';
import { COLORS } from 'core/constants';

interface IProps {
  needCutlery: boolean;
}

export const CutleryField = ({ needCutlery }: IProps) => {
  const { t } = useTranslation('orderStatus');

  return (
    <Cutlery>
      <CartField
        title={needCutlery ? t('Cutlery will be added') : t('Kudos! You skipped disposable cutlery')}
        subtitle={
          needCutlery
            ? t('Maybe skip it next time, if you don’t need it?')
            : t('You are helping to save the environment')
        }
        rightChild={<View />}>
        <Icon name={needCutlery ? EIconsNames.cutlery : EIconsNames.noCutlery} width={24} height={24} />
      </CartField>
    </Cutlery>
  );
};

const Cutlery = styled(View)`
  background: ${COLORS.lightGray};
  padding-top: 2;
  padding-bottom: 3;
  margin-bottom: -1;
`;
