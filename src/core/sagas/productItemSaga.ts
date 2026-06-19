import { put, call, takeLatest } from 'redux-saga/effects';

import {
  AddToFavoritesType,
  refreshProductListSuccess,
  getUserFavoritesError,
  addToProductFavoritesError,
  refreshProductListError,
} from 'core/reducers';

import { productsService } from 'services/ProductsService';
import { providersService } from 'services/ProvidersService';

import { IProductResponse, prepareProducts } from 'core/helpers';

import { ACTIONS } from '../constants';
import { reportService } from 'services/ReportService';

function* addToFavoritesSaga({ payload: { productId, providerId } }: AddToFavoritesType) {
  try {
    yield call(() => productsService.addToFavorites(productId));

    yield updateFavoritesListSaga(providerId);
  } catch (error) {
    reportService.reportError(error);
    yield put(addToProductFavoritesError(error));
  }
}

function* removeFromFavoritesSaga({ payload: { productId, providerId } }: AddToFavoritesType) {
  try {
    yield call(() => productsService.removeFromFavorites(productId));

    yield updateFavoritesListSaga(providerId);
  } catch (error) {
    reportService.reportError(error);
    yield put(getUserFavoritesError(error));
  }
}

function* updateFavoritesListSaga(providerId: number) {
  try {
    const {
      data: { content },
    } = yield call(() => providersService.getFavoritesProducts(providerId));

    yield put(
      refreshProductListSuccess({
        categoryName: 'Favorites',
        products: content?.map((product: IProductResponse) => prepareProducts(product)),
      }),
    );
  } catch (error) {
    reportService.reportError(error);
    yield put(refreshProductListError(error));
  }
}

export function* productItemSaga() {
  yield takeLatest(ACTIONS.ADD_TO_PRODUCT_FAVORITES, addToFavoritesSaga);
  yield takeLatest(ACTIONS.REMOVE_PRODUCT_FROM_FAVORITES, removeFromFavoritesSaga);
}
