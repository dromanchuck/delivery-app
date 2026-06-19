import React, { memo, Fragment } from 'react';
import { View, Text } from 'react-native';
import { ListItem } from 'atoms';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import { getFontFamily } from 'services/FontService';
import { IAdditives } from 'core/reducers';
import { COLORS } from 'core/constants';

interface IProps {
  additives: IAdditives[];
}

export const AdditivesSection = memo(({ additives }: IProps) => {
  const { t } = useTranslation('productDetailes');

  return additives?.length ? (
    <>
      <Container>
        <Title>{t('Additives')}</Title>
        {additives.map(({ name, additives: nested }, index) => {
          return (
            <View key={index}>
              <StyledListItem isSingle isCollapsible title={name} titleStyles={{ paddingRight: 15 }}>
                <View>
                  <Divider />
                  {nested.map((additive, index, items) => (
                    <Fragment key={index}>
                      <ListItem divider={index !== items.length - 1} title={`${additive.code} - ${additive.name}`} />
                    </Fragment>
                  ))}
                </View>
              </StyledListItem>
            </View>
          );
        })}
      </Container>
      <Line />
    </>
  ) : null;
});

const Container = styled(View)`
  padding-left: 15;
  padding-right: 15;
`;

const Title = styled(Text)`
  color: ${COLORS.charcoal};
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  margin-bottom: 17px;
  padding-top: 36px;
  font-size: 24px;
  line-height: 36px;
`;

const StyledListItem = styled(ListItem)`
  margin-bottom: 25px;
`;

const Divider = styled(View)`
  height: 1px;
  background-color: ${COLORS.charcoalMedium};
`;

const Line = styled(View)`
  height: 8px;
  width: 100%;
  background: ${COLORS.lightGray};
  border-top-width: 1;
  border-bottom-width: 1;
  border-color: ${COLORS.divider};
`;
