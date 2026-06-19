import { createSelector } from 'reselect';
import { equals } from 'ramda';

import { ISearchProvider } from '../reducers/ProvidersReducer';
import { IState, ReceiveType } from '../types';
import { IProducts, IProduct, IProductWithProviderInfo, ProductsViewType } from 'core/reducers/ProductsReducer';
import { ICartProduct, IExtraGroup } from 'core';

export const selectProductsCategories = createSelector(
  ({ products, filters }: IState) => ({
    products,
    filters,
  }),
  ({
    products: {
      categories: allCategories,
      lists: products,
      isShowAllProducts: isShowAllProductsReducer,
      allCompatibleProducts,
      allIncompatibleProducts,
      filteredCategories,
    },
    filters: { userIncompatible },
  }) => {
    const isShowAllProducts = userIncompatible ? isShowAllProductsReducer : true;

    const { incompatibleProductsCount, productsCount } = Object.keys(products).reduce(
      (acc, category) => {
        const currentProducts = products[category];
        const { length } = currentProducts;

        const { length: incompatibleProductsLength } = currentProducts.filter(
          (product: IProduct) =>
            !product?.custom_fields?.ingredients?.every(({ client_compatible }) => client_compatible),
        );

        return {
          incompatibleProductsCount: acc.incompatibleProductsCount + incompatibleProductsLength,
          productsCount: acc.productsCount + length,
        };
      },
      { incompatibleProductsCount: 0, productsCount: 0 },
    );

    const hasAllIncompatibleProducts = incompatibleProductsCount === productsCount;

    return {
      categories: isShowAllProducts ? allCategories : filteredCategories,
      products,
      hasAllIncompatibleProducts,
      hasIncompatibleProducts: Boolean(incompatibleProductsCount),
      isShowAllProducts,
      allCompatibleProducts,
      allIncompatibleProducts,
      hasProducts: Boolean(allCategories?.length && Object.keys(products)?.length),
      allCategories,
    };
  },
);

export const selectShowProviderHeader = createSelector<IState, IProducts, boolean>(
  ({ products }) => products,
  ({ showProviderHeader }) => showProviderHeader,
);

export const selectViewType = createSelector<IState, IProducts, boolean>(
  ({ products }) => products,
  ({ viewType }) => viewType === ProductsViewType.list,
);

export const selectIsRefreshing = createSelector<IState, IProducts, boolean>(
  ({ products }) => products,
  ({ isRefreshing }) => isRefreshing,
);

export const selectSearchProducts = createSelector(
  ({ providers }: IState) => providers,
  ({ searchProviders: providers }) => {
    return providers.reduce(
      (acc: IProductWithProviderInfo[], { products, name: providerName, id: providerId }: ISearchProvider) => {
        const productsWithProviderInfo = products.map((product) => ({ ...product, providerId, providerName }));
        return [...acc, ...productsWithProviderInfo];
      },
      [],
    );
  },
);

export const selectProductsIsLoading = createSelector(
  ({ products }: IState) => products,
  ({ isLoading }) => isLoading,
);

export const selectCurrentProvider = createSelector(
  ({ products }: IState) => products,
  ({ provider }) => provider,
);

export const selectCurrentProduct = (productId: number, categoryName: string) =>
  createSelector(
    ({ products }: IState) => products,
    ({ provider, lists }) => {
      const products = lists[categoryName];
      const currentProduct = products.find((product) => product.id === productId);

      return { ...currentProduct, phone: provider?.phone };
    },
  );

export const selectProductListByCategory = (categoryName: string) =>
  createSelector(
    ({ products }: IState) => products,
    ({ lists, provider }) => {
      return lists[categoryName]?.map((product) => ({
        ...product,
        providerId: provider?.id,
        providerName: provider?.name,
      }));
    },
  );

export const selectIsDeliveryCartCurrentShop = (providerId: number) =>
  createSelector(
    ({ cart, products }: IState) => ({
      cart,
      products,
    }),
    ({ cart: { receiveType, providers }, products }) => {
      const isSameShopInCart = providers?.providerId === providerId;
      const isSameShop = products?.provider?.id === providerId;
      const isDelivery = receiveType === ReceiveType.delivery;

      return (
        (isSameShopInCart && isDelivery) || (isSameShop && products?.provider?.receiveType === ReceiveType.delivery)
      );
    },
  );

export const selectCurrentProductProductDetails = (
  isCart: boolean = false,
  productId: number,
  defaultExtras?: IExtraGroup[],
) =>
  createSelector(
    ({ cart, productsDetails }: IState) => ({ cart, productsDetails }),
    ({ cart: { providers }, productsDetails: { products } }) => {
      return isCart
        ? (providers.products.find(
            (product) => product.productId === productId && equals(defaultExtras, product.selectedExtras),
          ) as ICartProduct)
        : products[productId];
    },
  );
