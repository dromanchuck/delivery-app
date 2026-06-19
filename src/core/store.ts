import { applyMiddleware, createStore, Store } from 'redux';
import createSagaMiddleware from 'redux-saga';
import { composeWithDevTools } from 'redux-devtools-extension';
import throttle from 'redux-throttle';

import { combineReducers } from 'redux';
import { Action } from 'redux-actions';

import {
  authorizationReducer,
  providersReducer,
  filterReducer,
  productsReducer,
  productsDetailsReducer,
  userReducer,
  cartReducer,
  setNewPasswordReducer,
  sendResetEmailReducer,
  messagesReducer,
  paymentsReducer,
  userFavoritesReducer,
  userRatingsReducer,
  languagesReducer,
  ordersReducer,
  routeMapReducer,
  termsAndPoliciesReducer,
  bootstrapReducer,
  recommendProviderReducer,
  complaintReducer,
  searchProductsReducer,
  mapReducer,
  nutritionsSettingsReducer,
  loadingReducer,
  errorReducer,
  successReducer,
  settingsReducer,
  couponReducer,
  notificationsReducer,
  vesselsReducer,
} from './reducers';

import { ACTIONS } from './constants';

import { rootSaga } from './saga';
import { IState } from './types';

const sagaMiddleware = createSagaMiddleware();

const defaultWait = 800;
const defaultThrottleOption = {
  leading: true,
  trailing: true,
};

const throttleMiddleware = throttle(defaultWait, defaultThrottleOption);

export const combinedReducer = combineReducers({
  loading: loadingReducer,
  error: errorReducer,
  success: successReducer,
  auth: authorizationReducer,
  providers: providersReducer,
  filters: filterReducer,
  products: productsReducer,
  productsDetails: productsDetailsReducer,
  user: userReducer,
  cart: cartReducer,
  setNewPassword: setNewPasswordReducer,
  sendResetEmail: sendResetEmailReducer,
  messages: messagesReducer,
  payments: paymentsReducer,
  favorites: userFavoritesReducer,
  ratings: userRatingsReducer,
  languages: languagesReducer,
  orders: ordersReducer,
  routeMap: routeMapReducer,
  terms: termsAndPoliciesReducer,
  bootstrap: bootstrapReducer,
  recommendProvider: recommendProviderReducer,
  complaint: complaintReducer,
  searchProducts: searchProductsReducer,
  map: mapReducer,
  nutritionsSettings: nutritionsSettingsReducer,
  coupons: couponReducer,
  settings: settingsReducer,
  notifications: notificationsReducer,
  vessels: vesselsReducer,
});

export const rootReducer = (state: IState, action: Action<any>): IState => {
  return action.type === ACTIONS.LOG_OUT
    ? combinedReducer(
        {
          ...initialRootState,
          languages: state.languages,
          settings: state.settings,
          bootstrap: state.bootstrap,
          map: state.map,
          providers: {
            ...state.providers,
            lists: {
              ...state.providers.lists,
              ['Favorites']: {
                providers: [],
                totalPages: 0,
                page: 0,
                totalElements: 0,
              },
            },
          },
        },
        action,
      )
    : combinedReducer(state, action);
};

const middlewares = [sagaMiddleware, throttleMiddleware];

export const store: Store<IState> = createStore(rootReducer, composeWithDevTools(applyMiddleware(...middlewares)));

export const initialRootState = {
  ...store.getState(),
};

sagaMiddleware.run(rootSaga);
