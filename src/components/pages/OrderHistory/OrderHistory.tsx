import React, { useEffect, Fragment, useCallback, useMemo } from 'react';
import styled from 'styled-components';
import { View, Text, StatusBar, Alert, RefreshControl, FlatList } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { TouchableOpacity } from 'react-native-gesture-handler';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/core';

import moment from 'moment';
import 'moment-timezone';
import { TFunction } from 'i18next';

import { ScreenHeader, MenuOrderRow } from 'molecules';
import { WINDOW_WIDTH } from 'services/PlatformService';
import { getFontFamily } from 'services/FontService';
import { getOrdersAction, IOrder, showRefreshingOrderHistory } from 'core';
import { selectUserOrderHistory } from 'selectors';
import { Icon, EIconsNames } from 'atoms';
import { useListPagination } from 'pages/Providers/ProviderList/loadMore';
import { monthsWords } from 'helpers/formatOrders';
import { ExtraPage } from 'organisms/ExtraPage';
import { deleteOrderHistory, deleteOrder } from 'core/reducers/OrdersReducer';
import { COLORS } from 'core/constants';
import { SCREENS } from 'navigation';

import { Preloader } from './Preloader';

interface IProps {
  route: { params: { fromTabbar?: boolean; fromCart?: boolean } };
}

interface IRenderProps {
  pressDeleteOrder: (id: number) => () => void;
  seeDetails: (order: IOrder) => () => void;
  t: TFunction;
  orders: any;
}

const renderItem = ({ t, orders, seeDetails, pressDeleteOrder }: IRenderProps) => ({ item: year }: any) => {
  const currentDate = moment();
  const isCurrentYear = currentDate.year() === Number(year);

  return (
    <Fragment key={year}>
      {Object.keys(orders[year]).map(month => {
        const isCurrentMonth = monthsWords[currentDate.month()] === month;
        return (
          <Fragment key={month}>
            <Month>
              <MonthText>
                {isCurrentMonth ? t('Earlier this month') : t(month)} {isCurrentYear ? '' : year}
              </MonthText>
            </Month>
            {orders[year][month].map((item: IOrder) => (
              <MenuOrderRow
                {...item}
                key={item.id}
                seeDetails={seeDetails(item)}
                deleteOrder={pressDeleteOrder(item.id)}
              />
            ))}
          </Fragment>
        );
      })}
    </Fragment>
  );
};

const keyExtractor = item => {
  return String(item);
};

const flatListStyling = { paddingTop: 10, paddingBottom: 150 };

export const OrderHistory = ({ route }: IProps) => {
  const navigation = useNavigation();
  const { t } = useTranslation('ordersHistory');
  const dispatch = useDispatch();
  const { orders, totalPages, page, isRefreshing, activeOrders, isLoading } = useSelector(selectUserOrderHistory);

  const { params } = route;
  const fromTabbar = params?.fromTabbar || false;
  const fromCart = params?.fromCart || false;
  const ordersKeys = useMemo(() => Object.keys(orders).sort((a, b) => Number(b) - Number(a)), [orders]);

  useEffect(() => {
    dispatch(getOrdersAction({ page: 0, pageInState: page }));
  }, [dispatch]);

  const seeDetails = useCallback(
    (order: IOrder) => () => {
      navigation.navigate('OrderStatus', order);
    },
    [navigation],
  );

  const pressDeleteOrderHistory = useCallback(() => dispatch(deleteOrderHistory()), [dispatch, deleteOrderHistory]);

  const pressDeleteOrder = useCallback((orderId: number) => () => dispatch(deleteOrder(orderId)), [
    deleteOrder,
    dispatch,
  ]);

  const onLoadingMore = useCallback(() => {
    dispatch(getOrdersAction({ page: page + 1, pageInState: page }));
  }, [dispatch, page, totalPages]);

  const pagination = useListPagination({
    error: null,
    onLoadingMore,
    currentPage: page,
    totalPages,
  });

  const onRefresh = useCallback(() => {
    dispatch(showRefreshingOrderHistory(true));
    dispatch(getOrdersAction({ page: 0, pageInState: page }));
  }, [dispatch, page]);

  const goBackHandler = useCallback(() => {
    if (fromCart) {
      navigation.navigate(SCREENS.Providers);

      return;
    }

    navigation.goBack();
  }, [dispatch, navigation, fromCart]);

  const { title, text, icon, width, height } = {
    title: t('No order history'),
    text: t(`You didn't order anything yet`),
    icon: EIconsNames.emptyOrders,
    width: 125,
    height: 107,
  };

  const onDelete = () => {
    Alert.alert(
      t('You are about to delete your complete order history'),
      t('Are you sure?'),
      [
        {
          text: t('No'),
        },
        { text: t('Yes'), onPress: pressDeleteOrderHistory, style: 'cancel' },
      ],
      { cancelable: false },
    );
  };

  return (
    <OrderHistoryContainer>
      <StatusBar barStyle="light-content" animated={true} />
      <ScreenHeader
        text={t('Order History')}
        onPress={goBackHandler}
        rightButton={
          <Trash onPress={onDelete}>
            <Icon name={EIconsNames.trash} />
          </Trash>
        }>
        {fromTabbar ? null : <Icon name={EIconsNames.arrow} width={24} height={24} />}
      </ScreenHeader>

      <OrderHistoryWrapper>
        <History>
          <FlatList
            {...pagination}
            contentContainerStyle={flatListStyling}
            data={ordersKeys}
            ListEmptyComponent={
              isLoading ? (
                <Preloader />
              ) : activeOrders.length === 0 ? (
                <Wrapper>
                  <ExtraPage title={title} text={text} icon={icon} width={width} height={height} />
                </Wrapper>
              ) : null
            }
            ListHeaderComponent={
              activeOrders.length > 0 ? (
                <>
                  <Month>
                    <MonthText>{t('Active orders')}</MonthText>
                  </Month>
                  {activeOrders.map((item: IOrder, orderIndex: number) => (
                    <MenuOrderRow
                      {...item}
                      key={orderIndex}
                      seeDetails={seeDetails(item)}
                      deleteOrder={pressDeleteOrder(item.id)}
                    />
                  ))}
                </>
              ) : null
            }
            renderItem={renderItem({ t, orders, seeDetails, pressDeleteOrder })}
            keyExtractor={keyExtractor}
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            style={{ paddingTop: 20 }}
            refreshControl={
              <RefreshControl
                refreshing={isRefreshing}
                onRefresh={onRefresh}
                tintColor={COLORS.charcoalMedium}
                progressBackgroundColor={COLORS.charcoalMedium}
              />
            }
          />
        </History>
      </OrderHistoryWrapper>
    </OrderHistoryContainer>
  );
};

const OrderHistoryContainer = styled(View)`
  height: 100%;
`;

const OrderHistoryWrapper = styled(View)`
  width: ${WINDOW_WIDTH};
  align-items: center;
`;

const History = styled(View)`
  width: 100%;
  height: 100%;
`;

const Month = styled(View)`
  margin-bottom: 16px;
  padding-left: 16px;
  margin-top: 16;
`;

const MonthText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 24px;
  line-height: 36px;
  color: ${COLORS.charcoal};
`;

const Trash = styled(TouchableOpacity)`
  z-index: 12;
`;

const Wrapper = styled(View)`
  padding-top: 200;
`;
