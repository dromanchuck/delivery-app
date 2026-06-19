import moment from 'moment';
import 'moment-timezone';

import {
  IProvider,
  ICategories,
  ICartProviderList,
  ISearchProvider,
  IProduct,
  ICoordinates,
  ICartPickUp,
  IAddress,
  PaymentType,
} from './reducers';

import { IWorkingHours, ICartProduct, NativeMethods, PaymentMethodType, IExtraGroupResponse } from 'core/reducers';
import { prepareWorkingHours } from 'helpers/index';
import { getTimeDiff } from 'helpers/cart';
import { getSelectedExtras, prepareExtras } from 'helpers/products';
import { IFilterReceiveTypes } from './reducers/FilterReducer';
import { ReceiveType } from './types';

export interface IRate {
  score: number;
  score_counter: number;
}

export interface IProviderResponse {
  address: string;
  logo_url: string;
  id: number;
  likes: number;
  preparation_time: string;
  rating?: IRate;
  working_hours: IWorkingHours[];
  name: string;
  keywords: ICategories[];
  provider_icon_url?: string;
  location_name: string;
  isFavorite: boolean;
  coordinates: ICoordinates;
  active: boolean;
  offline: boolean;
  shop_phone: string;
  max_order_amount: number;
  time_zone: string;
  icon_url: string;
  providerIconUrl: string;
  accepting_orders: boolean;
  provider_type: string;
  currency: string;
}

export interface ISearchProviderResponse {
  content: IProduct[];
  value: IProviderResponse;
}

export interface IProductResponse {
  background_url: string;
  id: number;
  rating?: IRate;
  name: string;
  price: number;
  preparation_time: string;
  currency: string;
  custom_fields: any;
  modifier_groups: IExtraGroupResponse[];
}

interface IOrders {
  order_items: IOrderItem[];
  pickup_time: string;
  provider_id: number;
  type: string;
}

export interface ICouponId {
  coupon_id: string;
}
export interface ICartOrder {
  currency_code: string;
  orders: IOrders[];
  coupon_id?: number;
}

export const getTodayWorkingHours = (workingHours: IWorkingHours[]) => {
  const todayIndex = new Date().getDay() - 1;

  return workingHours[todayIndex] || workingHours[0];
};

export const prepareProvider = ({
  working_hours,
  logo_url: backgroundImage,
  preparation_time: preparationTime,
  icon_url: providerIconUrl,
  location_name: locationName,
  isFavorite,
  providerIconUrl: mapProviderIconUrl,
  time_zone = 'Europe/Berlin',
  accepting_orders,
  offline,
  provider_type,
  ...rest
}: IProviderResponse): IProvider => {
  if (provider_type === 'POTENTIAL_SHOP') {
    return {
      ...rest,
      backgroundImage,
      preparationTime,
      providerIconUrl: providerIconUrl ? providerIconUrl : mapProviderIconUrl,
      workingHours: [],
      provider_type,
      locationName,
      favorite: isFavorite,
      time_zone,
      isOfflineTerminal: offline,
      infoStopAcceptingOrders: {
        ordersStopped: !accepting_orders,
        status: '',
      },
    };
  }
  const { workingHours, workingHoursCurrentInfo } = prepareWorkingHours(working_hours, time_zone);

  return {
    ...rest,
    backgroundImage,
    preparationTime,
    providerIconUrl: providerIconUrl ? providerIconUrl : mapProviderIconUrl,
    workingHours,
    workingHoursCurrentInfo,
    locationName,
    favorite: isFavorite,
    time_zone,
    isOfflineTerminal: offline,
    working_hours,
    provider_type,
    infoStopAcceptingOrders: {
      ordersStopped: !accepting_orders,
      status: '',
    },
  };
};

export const prepareProviders = (providers: IProviderResponse[]): IProvider[] => providers.map(prepareProvider);

export const parseFilters = (filterData: any): string | undefined => {
  const selectedFilter = Object.entries(filterData).find(([_, isChecked]) => isChecked);

  if (selectedFilter) {
    if (selectedFilter[0] === 'all') {
      return '';
    }
    return selectedFilter[0];
  }
};

export const getPreparationTime = (time: [number, number]) => {
  const [hours, minutes] = time;

  return `${hours >= 10 ? hours : `0${hours}`}:${minutes >= 10 ? minutes : `0${minutes}`}`;
};

export const prepareProducts = ({ id, name, custom_fields, modifier_groups, ...rest }: IProductResponse) => {
  const preparationTime = rest.preparation_time ? rest.preparation_time : null;
  const currency = rest.currency ? rest.currency : 'EUR';

  const preparedExtras = modifier_groups ? prepareExtras(modifier_groups) : [];
  const selectedExtras = modifier_groups ? getSelectedExtras(preparedExtras) : [];

  if (Boolean(custom_fields)) {
    const { ingredients, nutritions: nutrition, additives } = custom_fields;

    return {
      ...rest,
      id,
      productName: name,
      preparationTime,
      currency,
      extraGroups: preparedExtras,
      selectedExtras,
      custom_fields: { ingredients, nutrition, additives },
    };
  }

  return {
    ...rest,
    id,
    productName: name,
    preparationTime,
    currency,
    custom_fields: { ingredients: [], nutrition: [], additives: [] },
    extraGroups: preparedExtras,
    selectedExtras,
  };
};

const getPickUpTime = ({
  time_zone,
  preparationTime,
  providersPickUp,
  additionalTime = 0,
}: {
  time_zone: string;
  preparationTime: string;
  providersPickUp?: { pickUpDate: string; startPickUpTime: string; pickUpTime: string } | undefined;
  additionalTime?: number;
}) => {
  const mask = 'YYYY-MM-DDTHH:mm:ssZ';

  if (providersPickUp && preparationTime) {
    const { pickUpTime, pickUpDate } = providersPickUp;
    const [date, month, year] = pickUpDate?.split('/');

    const { minutes, hours } = preparePickUpTime(pickUpTime, time_zone, preparationTime, pickUpDate, additionalTime);

    return moment.tz(`${year}-${month}-${date} ${hours}:${minutes}`, mask, time_zone);
  }

  return moment();
};

export const prepareOrder = ({
  productsList,
  currency_code,
  paymentMethod,
  paymentMethodType,
  couponId,
  providersPickUp,
  needCutlery,
  tipsPercent,
  comment,
  address,
  needBags,
  saveAddress,
  amountOfGuests,
  isDineIn,
  paymentType,
}: {
  productsList: ICartProviderList;
  needCutlery: boolean;
  tipsPercent: number;
  needBags: boolean;
  paymentMethod?: string;
  providersPickUp?: ICartPickUp;
  currency_code?: string;
  paymentMethodType?: PaymentMethodType;
  couponId?: number;
  comment?: string;
  address?: IAddress;
  saveAddress?: boolean;
  amountOfGuests?: number;
  isDineIn?: boolean;
  paymentType?: PaymentType;
}): ICartOrder => {
  const currentProducts = productsList.products || [];
  const { time_zone, providerId, delivery_settings } = productsList;
  const products = currentProducts?.filter(({ count }) => count !== 0);
  const deliveryTime = delivery_settings?.time || '00:00';

  const [deliveyHours, deliveryMinutes] = deliveryTime.split(':');
  const additionalTime = address ? Number(deliveryMinutes) + Number(deliveyHours) * 60 : 0;

  const pickup_time = getPickUpTime({
    time_zone,
    preparationTime: productsList.preparation_time,
    providersPickUp: providersPickUp[providerId],
    additionalTime,
  });

  if (!products?.length) {
    return { currency_code, coupon_id: couponId, orders: [] };
  }

  return {
    currency_code,
    coupon_id: couponId,
    orders: [
      {
        provider_id: providerId,
        type: address ? 'DELIVERY' : amountOfGuests ? 'DINE_IN' : 'TAKE_OUT',
        pickup_time,
        payment_method_id: paymentMethod,
        payment_method_type: paymentMethodType,
        payment_provider_type: paymentType,
        is_need_cutlery: needCutlery,
        is_customer_own_bag: address ? undefined : !needBags,
        tips_percent: tipsPercent / 100,
        comment,
        guest_count: amountOfGuests,
        is_save_user_address: saveAddress,
        delivery_address: address
          ? {
              address: address.address1,
              address_2: address.address2,
              city: address.city,
              company_name: address.company,
              first_name: address.firstName,
              floor: address.floor,
              last_name: address.secondName,
              zip_code: address.zipCode,
            }
          : undefined,
        order_items: products.reduce(
          (
            acc: { quantity: number; product_id?: number; product_extra_id?: number }[],
            { count, productId, extras, packaging_type }: ICartProduct,
            index: number,
          ) => {
            const packaging_type_value = packaging_type === 'CUSTOMER_OWN' && address ? undefined : packaging_type;

            if (extras?.length) {
              const extraIdsWithCount = extras?.flatMap(({ extras }) =>
                extras.map(item => ({ id: item.extra_id, count: item.count })),
              );

              const extrasArr = extraIdsWithCount.map((extra: { id: number; count: number }) => ({
                modifier_group_item_id: extra.id,
                quantity: extra.count * count || count,
                product_id: productId,
                group_id: index,
              }));

              return [
                ...acc,
                {
                  quantity: count,
                  product_id: productId,
                  group_id: index,
                  packaging_type: isDineIn ? undefined : packaging_type_value,
                },
                ...extrasArr,
              ];
            }

            return [
              ...acc,
              {
                quantity: count,
                product_id: productId,
                group_id: index,
                packaging_type: isDineIn ? undefined : packaging_type_value,
              },
            ];
          },
          [],
        ),
      },
    ],
  };
};

const providerToSearchProvider = (products: IProduct[]) => (provider: IProvider): ISearchProvider => {
  const productsWithCustomFields = products.map(product => {
    return {
      ...product,
      custom_fields: {
        ingredients: product?.custom_fields?.ingredients || [],
        nutrition: product?.custom_fields?.nutritions || [],
        additives: product?.custom_fields?.additives || [],
      },
    };
  });

  return {
    ...provider,
    products: productsWithCustomFields,
  };
};

export const compose = (...fns: Function[]) =>
  fns.reduceRight(
    (prevFn, nextFn) => (...args: any[]) => nextFn(prevFn(...args)),
    (value: any) => value,
  );

const prepareSearchProvider = (products: IProduct[]) => compose(providerToSearchProvider(products), prepareProvider);

export const prepareSearchProviders = (providers: ISearchProviderResponse[], searchText: string): ISearchProvider[] =>
  providers
    .filter(({ value }) => value.working_hours.length)
    .map(({ value, content }: ISearchProviderResponse) =>
      prepareSearchProvider(searchText.length ? content : [])(value),
    );

export const getDisplayedPrice = (currency: string, price: number) =>
  currency === 'EUR' ? String(price?.toFixed(2)).replace('.', ',') : price?.toFixed(2);

export const preparePickUpTime = (
  time: string,
  time_zone: string,
  preparationTime: string,
  pickUpDate: string,
  additionalTime: number,
) => {
  const currentDate = moment.tz(time_zone);
  const [_, prepMinutes] = preparationTime.split(':');
  const preparationMinutes = Number(prepMinutes) + additionalTime;

  const timeDiff = getTimeDiff(currentDate.format('HH:mm'), time, pickUpDate);
  const [pickHours, pickMinutes] = time.split(':');

  const year = currentDate.year();
  const month = currentDate.month();
  const date = currentDate.date();

  if (timeDiff <= preparationMinutes) {
    const pickUpTime = currentDate.clone().add(preparationMinutes, 'minutes').format('HH:mm');
    const [hours, minutes] = pickUpTime.split(':');

    return { hours, minutes, year, month, date };
  }

  return { hours: pickHours, minutes: pickMinutes, year, month, date };
};

export const toPaymentMethodType = {
  [NativeMethods.ApplePay]: PaymentMethodType.APPLE_PAY,
  [NativeMethods.GooglePay]: PaymentMethodType.GOOGLE_PAY,
};

export const toNativeMethods = {
  [PaymentMethodType.APPLE_PAY]: NativeMethods.ApplePay,
  [PaymentMethodType.GOOGLE_PAY]: NativeMethods.GooglePay,
};

export const prepareRatingsProviders = (providers: any) => {
  return providers?.map(provider => ({
    ...provider,
    address: provider.address || provider.location_name,
    providerIconUrl: provider.icon_url || provider.logo_url,
    working_hours: provider.working_hours,
    time_zone: 'Europe/Berlin',
    pickup_time: provider.order_date,
    provider_time_zone: 'Europe/Berlin',
    order_items: [],
    provider_icon_url: provider.icon_url || provider.logo_url,
    provider_id: provider.provider_id,
    name: provider.shop_name,
    pickup_number: provider.order_id,
    currency_code: 'EUR',
    total_amount: provider.order_amount,
    id: provider.order_id,
    preparationTime: provider.preparation_time,
    user_rating: provider.user_rating,
    ratings_count: provider.ratings_count,
    likes_count: provider.likes_count,
    preparation_time: provider.preparation_time,
    rating: {
      score: provider.average_rating,
      score_counter: provider.ratings_count,
    },
    likes: provider.likes_count,
    accepting_orders: provider.is_shop_accepting_orders,
    city: provider.shop_city,
    offline: provider.is_offline,
  }));
};

const orderTypesMap = {
  [ReceiveType.delivery]: 'DELIVERY',
  [ReceiveType.dineIn]: 'DINE_IN',
  [ReceiveType.pickUp]: 'TAKE_OUT',
};

export const changeToOrderTypes = (receiveTypes: IFilterReceiveTypes) => {
  const keys: ReceiveType[] = Object.keys(receiveTypes);

  return keys.reduce((acc: string[], key: ReceiveType) => (receiveTypes[key] ? [...acc, orderTypesMap[key]] : acc), []);
};
