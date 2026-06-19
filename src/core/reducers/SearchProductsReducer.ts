import { handleActions, createAction } from 'redux-actions';
import { IProduct } from './ProductsReducer';
import { ACTIONS } from 'core/constants';

export interface ISearchProducts {
  products: { [key: string]: IProduct[] };
}

const defaultState: ISearchProducts = {
  products: {},
};

export const searchProductsReducer = handleActions<ISearchProducts, any>(
  {
    [ACTIONS.SET_SEARCH_PRODUCTS]: (state: ISearchProducts, { payload: products }) => {
      return { ...state, products };
    },
  },
  defaultState,
);
