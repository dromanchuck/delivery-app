import { equals } from 'ramda';
import { createSelector } from 'reselect';

import { ICard, ICart, ICartProduct, IExtraGroup, NativeMethods } from '../reducers';
import { IState } from '../types';
import { getProductCount } from 'helpers/cart';
// import { PaymentType } from 'core/reducers/CartReducer';

export const selectProductCountAndSum = createSelector(
  ({ cart, coupons }: IState) => ({ ...cart, ...coupons }),
  ({ providers, totalSum, currency, includedVat, discountAmount, grossSum, tipsAmount, couponId }) => {
    const count = getProductCount(providers.products);

    return {
      totalSum,
      count,
      currency,
      includedVat,
      discountAmount,
      grossSum,
      tipsAmount,
      couponId,
    };
  },
);

export const selectCouponInfo = createSelector(
  ({ cart }: IState) => cart,
  ({ couponError }) => ({
    couponError,
  }),
);

export const selectCoupon = createSelector(
  ({ cart }: IState) => cart,
  ({ couponId }) => ({
    couponId,
  }),
);

export const selectCartProducts = createSelector(
  ({ cart }: IState) => cart,
  ({ providers }) => providers?.products || [],
);

export const selectCurrentPaymentMethod = createSelector(
  ({ cart, payments }: IState) => ({ ...cart, ...payments }),
  ({ paymentMethod, cards }) => {
    if (paymentMethod === NativeMethods.ApplePay || paymentMethod === NativeMethods.GooglePay) {
      return { brand: paymentMethod, lastFour: '' } as ICard;
    }

    // if (paymentMethod === PaymentType.PAYPAL) {
    //   return { brand: 'PayPal', lastFour: '' } as ICard;
    // }

    return cards?.find(card => card.id === paymentMethod);
  },
);

export const selectCurrentPaymentId = createSelector(
  ({ cart }: IState) => cart,
  ({ paymentMethod }) => paymentMethod,
);

export const selectCreateOrderStatus = createSelector(
  ({ cart }: IState) => cart,
  ({ loading, success, error }) => ({ loading, success, error }),
);

export const selectCartProviders = createSelector(
  ({ cart }: IState) => cart,
  ({ providers }) => providers,
);

export const selectPickUpTime = createSelector(
  ({ cart }: IState) => cart,
  ({ providersPickUp }) => providersPickUp,
);

export const selectIsCartIndicatorShowed = createSelector(
  ({ cart }: IState) => cart,
  ({ showIndicator }) => showIndicator,
);

export const selectCartCurrentExtras = (productId: number) =>
  createSelector(
    ({ cart }: IState) => cart,
    ({ providers: { products } }) => products.find(product => product?.productId === productId)?.selectedExtras || [],
  );

export const selectNeedCutlery = createSelector(
  ({ cart }: IState) => cart,
  ({ needCutlery }) => needCutlery,
);

export const selectNeedBags = createSelector(
  ({ cart }: IState) => cart,
  ({ needBags }) => needBags,
);

export const selectTipsPercent = createSelector(
  ({ cart }: IState) => cart,
  ({ tipsPercent }) => tipsPercent,
);

export const selectTipsAmount = createSelector(
  ({ cart }: IState) => cart,
  ({ tipsAmount }) => tipsAmount,
);

export const selectCartComment = createSelector(
  ({ cart }: IState) => cart,
  ({ comment }) => comment,
);

export const selectAddress = createSelector(
  ({ cart }: IState) => cart,
  ({ address }) => address,
);

export const selectCartProductById = (id: number, extras: IExtraGroup[]) =>
  createSelector(
    ({ cart }: IState) => cart,
    ({ providers }) => providers.products.find(item => item.productId === id && equals(item.extras, extras)),
  );

export const selectIsCalculate = createSelector(
  ({ cart }: IState) => cart,
  ({ isCalculate }) => isCalculate,
);

export const selectReducedCO2 = createSelector(
  ({ cart }: IState) => cart,
  ({ reducedCO2 }) => reducedCO2,
);

export const selectProductsWithPackaging = createSelector(
  ({ cart }: IState) => cart,
  ({ providers: { products } }) => {
    const julienneSet = new Set();
    const ownSet = new Set();
    const currentProducts = products || [];

    const { ownPackagingProducts, julienneVesselsProducts } = currentProducts?.reduce(
      (
        acc: { ownPackagingProducts: ICartProduct[]; julienneVesselsProducts: ICartProduct[] },
        product: ICartProduct,
      ) => {
        const is_available_for_customer_package = product?.vessel_settings?.is_available_for_customer_package;
        const is_available_for_julienne_vessels = product?.vessel_settings?.is_available_for_julienne_vessels;

        if (is_available_for_julienne_vessels && !julienneSet.has(product.productId)) {
          julienneSet.add(product.productId);

          return {
            ...acc,
            julienneVesselsProducts: [
              ...acc.julienneVesselsProducts,
              { ...product, productCount: product?.count || 1 },
            ],
          };
        } else if (is_available_for_julienne_vessels && julienneSet.has(product.productId)) {
          const newJulienneVesselsProducts = acc.julienneVesselsProducts.map(item =>
            item.productId === product.productId
              ? { ...item, productCount: item?.productCount + (product?.count || 1) }
              : item,
          );

          return { ...acc, julienneVesselsProducts: newJulienneVesselsProducts };
        }

        if (is_available_for_customer_package && !ownSet.has(product.productId)) {
          ownSet.add(product.productId);

          return {
            ...acc,
            ownPackagingProducts: [...acc.ownPackagingProducts, { ...product, productCount: product?.count || 1 }],
          };
        } else if (is_available_for_customer_package && ownSet.has(product.productId)) {
          const newOwnPackagingProducts = acc.ownPackagingProducts.map(item =>
            item.productId === product.productId
              ? { ...item, productCount: item?.productCount + (product?.count || 1) }
              : item,
          );

          return { ...acc, ownPackagingProducts: newOwnPackagingProducts };
        }

        return acc;
      },
      {
        ownPackagingProducts: [],
        julienneVesselsProducts: [],
      },
    );

    const allProducts = [...ownPackagingProducts, ...julienneVesselsProducts];
    const isSomeProductsPackaged = allProducts.some(product => product.packaging_type);

    const amountOfTrueOwnPackaging = ownPackagingProducts.reduce((acc: number, product) => {
      return acc + Number(Boolean(product.packaging_type));
    }, 0);

    const amountOfTrueJulienneVessels = julienneVesselsProducts.reduce((acc: number, product) => {
      return acc + Number(Boolean(product.packaging_type));
    }, 0);

    return {
      ownPackagingProducts,
      julienneVesselsProducts,
      allProducts,
      isSomeProductsPackaged,
      amountOfTrueAllProductsToggles: amountOfTrueOwnPackaging + amountOfTrueJulienneVessels,
      amountOfTrueJulienneVessels,
      amountOfTrueOwnPackaging,
    };
  },
);

export const selectShowVesselHint = createSelector(
  ({ cart }: IState) => cart,
  ({ showVesselHint }) => showVesselHint,
);

export const selectCartCoupons = createSelector(
  ({ cart }: IState) => cart,
  ({ coupons }) => coupons,
);

export const selectSaveAddress = createSelector(
  ({ cart }: IState) => cart,
  ({ saveAddress }) => saveAddress,
);

export const selectCartReceiveType = createSelector(
  ({ cart }: IState) => cart,
  ({ receiveType }) => receiveType,
);

export const selectAmountOfGuests = createSelector(
  ({ cart }: IState) => cart,
  ({ amountOfGuests }) => amountOfGuests,
);

export const selectIsPossibleVessels = createSelector(
  ({ cart }: IState) => cart,
  ({ providers }) => {
    const isPossibleVessels = providers?.products?.find(
      product => product.vessel_settings.is_available_for_julienne_vessels,
    );

    return isPossibleVessels;
  },
);

export const selectCartCoupon = createSelector(
  ({ cart }: IState) => cart,
  ({ coupons, couponId }) => coupons?.find(item => item.id === couponId),
);

export const selectIsCartIndicatorVisible = createSelector(
  ({ cart }: IState) => cart,
  ({ showIndicator, providers }) => {
    const count = getProductCount(providers.products);
    const isEmpty = count === 0;

    return showIndicator && !isEmpty;
  },
);

export const selectPaymentType = createSelector(
  ({ cart }: IState) => cart,
  ({ paymentType }) => paymentType,
);
