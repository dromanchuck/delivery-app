import { takeEvery, select, call, put, all } from 'redux-saga/effects';
import { Action } from 'redux-actions';
import R from 'ramda';
import { showMessage } from 'react-native-messages';
import i18next from 'i18next';

import { ACTIONS } from '../constants';
import { providersService } from 'services/ProvidersService';
import { IProductResponse, prepareProducts, prepareProvider } from '../helpers';
import { ICategories } from 'core';
import { reportService } from 'services/ReportService';
import { IState, ReceiveType, TypesOfMessages } from 'core/types';

import {
  getProductsSuccess,
  showProductsRefreshing,
  getProductsRequest,
  IProduct,
  setCurrentProvider,
} from 'core/reducers/ProductsReducer';
import { getProfile, selectCartReceiveType } from 'core/selectors';
import { navigate } from 'services/NavigationService';

import { takeEveryWithRace } from './commonSagas';
import { flashMessageService } from 'services/FlashMessageService';

function* getProductsSaga({ payload: id }: Action<{ payload: number }>) {
  const isRefreshing = yield select(({ products: { isRefreshing } }: IState) => isRefreshing);
  const { email } = yield select(getProfile);
  const receiveType = yield select(selectCartReceiveType);

  try {
    const [{ data }, providerResponse, favoritesResponse] = yield all(
      email
        ? [
            call(() => providersService.getProvidersProducts(id)),
            call(() => providersService.getProviderById(id)),
            call(() => providersService.getFavoritesProducts(id)),
          ]
        : [call(() => providersService.getProvidersProducts(id)), call(() => providersService.getProviderById(id))],
    );

    if (data) {
      const preparedProvider = prepareProvider(providerResponse.data);
      const has_dine_in = preparedProvider?.dine_in_settings?.is_enabled || false;
      const has_delivery = preparedProvider?.has_delivery || false;

      const provider = {
        ...preparedProvider,
        receiveType:
          has_delivery && receiveType === ReceiveType.delivery
            ? receiveType
            : has_dine_in && receiveType === ReceiveType.dineIn
            ? receiveType
            : ReceiveType.pickUp,
        has_dine_in,
      };

      const { categories, products, currency } = data.reduce(
        (
          acc: { currency: string; categories: ICategories[]; products: { [key: string]: IProduct[] } },
          current: { category: ICategories; products: IProductResponse[] },
          index: number,
        ) => {
          const { category, products } = current;
          const preparedProducts = products.map((product: IProductResponse) => prepareProducts(product));

          const { length } = preparedProducts;

          const { length: incompatibleProductsLength } = preparedProducts.filter((product: IProduct) => {
            return !product?.custom_fields?.ingredients?.every(({ client_compatible }) => client_compatible);
          });

          const isCompatibleCategory = incompatibleProductsLength !== length;

          return {
            ...acc,
            categories: [...acc.categories, { ...category, isCompatibleCategory, index }],
            products: { ...acc.products, [category.name]: preparedProducts },
            currency: !acc.currency && length ? preparedProducts[0].currency : acc.currency,
          };
        },
        { categories: [], products: {}, currency: null },
      );

      if (categories.length === 0) {
        yield put(
          getProductsSuccess({
            categories: [],
            products: {},
            provider: { ...provider, currency },
            isShowAllProducts: false,
          }),
        );
        return;
      }

      const sorter = R.sortBy(R.prop('index'));
      const sortedCategories = sorter(categories);

      const allCompatibleProducts = categories.every(({ isCompatibleCategory }: ICategories) => isCompatibleCategory);

      const allIncompatibleProducts = categories.every(
        ({ isCompatibleCategory }: ICategories) => !isCompatibleCategory,
      );

      if (Boolean(email)) {
        const {
          data: { content: favorites },
        } = favoritesResponse;

        const preparedFavorites = favorites.map((product: IProductResponse) => prepareProducts(product));
        const allProducts = Object.values(products).flat();

        const { length: incompatibleFavoritesProductsLength } = preparedFavorites.filter((product: IProduct) => {
          const productItem = allProducts.find(item => product.id === item.id);

          const currentProduct = productItem || product;

          return !currentProduct?.custom_fields?.ingredients?.every(({ client_compatible }) => client_compatible);
        });

        const isCompatibleFavoritesCategory = incompatibleFavoritesProductsLength
          ? incompatibleFavoritesProductsLength !== preparedFavorites.length
          : true;

        yield put(
          getProductsSuccess({
            allCompatibleProducts,
            allIncompatibleProducts,
            provider: { ...provider, currency },
            categories:
              preparedFavorites.length > 0
                ? [
                    { name: 'Favorites', id: 0, isCompatibleCategory: isCompatibleFavoritesCategory },
                    ...sortedCategories,
                  ]
                : sortedCategories,
            products:
              preparedFavorites.length > 0 ? { ['Favorites']: preparedFavorites, ...products } : { ...products },
            isShowAllProducts: false,
          }),
        );
      }

      if (Boolean(!email)) {
        yield put(
          getProductsSuccess({
            categories: sortedCategories,
            products,
            isShowAllProducts: false,
            provider: { ...provider, currency },
          }),
        );
      }

      if (isRefreshing) {
        yield put(showProductsRefreshing(false));
      }
    }
  } catch (err: any) {
    if (err.response.data?.status === 400 && err.response.data.resource_key === 'SHOP_IS_INACTIVE') {
      navigate('Providers');

      flashMessageService.showSuccessMessage({
        text:
          i18next.language === 'en'
            ? 'Selected shop is currently unavailable'
            : 'Gewählter Shop ist momentan nicht verfügbar ',
      });
    }
    reportService.reportError(err);
  }
}

function* refreshProductsListSaga({ payload: { providerId } }: Action<{ categoryName: string; providerId: number }>) {
  try {
    yield put(getProductsRequest(providerId));

    const provider = yield call(() => providersService.getProviderById(providerId));

    if (provider) {
      const preparedProvider = prepareProvider(provider.data);

      yield put(setCurrentProvider(preparedProvider));
    }
  } catch (e) {
    reportService.reportError(e);
    yield put(showProductsRefreshing(false));
  }
}

export function* productsSaga() {
  yield takeEvery(ACTIONS.REFRESH_PRODUCT_LIST, refreshProductsListSaga);
  yield* takeEveryWithRace(ACTIONS.GET_PRODUCTS_REQUEST, getProductsSaga, ACTIONS.GET_PRODUCTS_REQUEST);
}
