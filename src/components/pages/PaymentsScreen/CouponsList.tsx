import React, { useCallback } from 'react';
import { FlatList, RefreshControl } from 'react-native';
import styled from 'styled-components';
import { widthPercentageToDP } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/core';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import { getCouponsRequest, ICoupon, IState } from 'core';
import { CouponCard } from 'molecules';
import { ListContainer, AddNewButton } from './common';
import { EIconsNames } from 'atoms';
import { ExtraPage } from 'organisms/ExtraPage';
import { useCouponsError } from 'hooks';
import { COLORS } from 'core/constants';

export interface ICouponsListProps {
  coupons: ICoupon[];
}

const keyExtractor = item => String(item.id);

export const CouponsList = ({ coupons }: ICouponsListProps) => {
  const { t } = useTranslation('paymentsMethods');
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const isLoading = useSelector(({ coupons }: IState) => coupons.isLoading);
  useCouponsError();

  const onPress = useCallback(() => {
    navigation.navigate('CouponForm', { isList: false });
  }, []);

  const { title, text, icon, width, height } = {
    title: t('No coupons'),
    text: t(`You can add a coupon to get a discount`),
    icon: EIconsNames.noCoupons,
    width: 124,
    height: 118,
  };

  const onRefresh = useCallback(() => {
    dispatch(getCouponsRequest());
  }, [getCouponsRequest, dispatch]);

  return (
    <ListContainer>
      {coupons?.length ? (
        <Container
          keyExtractor={keyExtractor}
          data={coupons}
          refreshControl={
            <RefreshControl
              onRefresh={onRefresh}
              refreshing={isLoading}
              tintColor={COLORS.charcoalMedium}
              progressBackgroundColor={COLORS.charcoalMedium}
            />
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 200 }}
          renderItem={({ item }) => <CouponCard {...(item as ICoupon)} />}
        />
      ) : (
        <ExtraPage title={title} text={text} icon={icon} width={width} height={height} />
      )}

      <AddNewButton onPress={onPress}>{t('Add new coupon')}</AddNewButton>
    </ListContainer>
  );
};

const Container = styled(FlatList)`
  width: ${widthPercentageToDP(91.5)};
  margin: auto;
  padding-top: 30;
`;
