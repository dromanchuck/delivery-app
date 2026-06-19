import { takeEvery, call, put, all, select } from 'redux-saga/effects';
import AsyncStorage from '@react-native-community/async-storage';
import { Action } from 'redux-actions';

import SplashScreen from 'react-native-splash-screen';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import { AxiosResponse } from 'axios';

import {
  SendEmailType,
  SubmitSignInType,
  sendEmailSuccess,
  updateAccountSuccess,
  UpdateAccountSuccessType,
  IUserResponse,
  resetAuth,
  getTermsAndPoliciesSuccess,
  sendEmailFailure,
  onSubmitAuthActionError,
  updateAccountError,
  changeLanguageSuccess,
  changeLanguageError,
  resendActivationError,
  applyChangePasswordError,
  getCurrentOrder,
  unauthorizeAction,
  showDeletedUserMessageSuccess,
  setIsAfterRegistration,
  getTermsAndPoliciesFailure,
  setSelectedLanguage,
  setSettingsAppDistance,
  getGuestTokenError,
  applySettingsAction,
  setAfterInstallation,
  setUserIncompatible,
  setDefaultPaymentMethodSuccess,
  getAppSettingsSuccess,
  getAppSettingsFailure,
  PaymentMethodType,
  setCartPaymentMethod,
  ILanguage,
  IUserAuth,
  PaymentType,
  IOrder,
} from 'core/reducers';

import { guestService } from 'services/GuestService';
import { authService } from 'services/AuthService';
import { getProfile, selectCurrentOrder, selectIsGuest, selectIsNeedToUpdate } from 'selectors';
import { navigate } from 'services/NavigationService';

import { ACTIONS } from '../constants';
import { ITokens, IState } from 'core/types';
import { languageService, languagesMapRevert } from 'services/LanguageService';

import { reportService } from 'services/ReportService';
import { settingsService } from 'services/SettingsService';

import { toNativeMethods } from 'core/helpers';
import { IAuthorization, setAddress } from 'core/reducers/AuthReducer';
import { userService } from 'services/UserService';
import { isIOS } from 'services/PlatformService';

import { getNutritionsSettingsSaga } from './nutritionsSettingsSaga';
import { initProvidersSaga } from './mapSaga';
import { startListeningToPush, stopPushAppSaga } from './pushNotificationsSaga';
import { getOrdersSaga, getOrderStatusSaga } from './ordersSaga';
import { getVesselsSaga } from './vesselsSaga';
import { getUserCardsSaga } from './paymentsSaga';
import { getUserMessagesSaga } from './messagesSaga';
import { getUserFavoritesSaga } from './userFavoritesSaga';
import { getCartSaga } from './cart/cartSaga';
import { getStatisticsSaga } from './userSaga';

function* sendEmailSaga({ payload: { email, fromCart } }: SendEmailType) {
  try {
    const profile: AxiosResponse<any> = yield call(() => authService.getProfileByEmail(email.toLowerCase()));

    if (profile) {
      const { data } = profile;

      navigate('AuthForm', { ...data, fromCart });
    }
  } catch (error) {
    reportService.reportError(error);
    const { status } = error.response;
    yield put(resetAuth());

    if (status === 500) {
      navigate('Welcome');
    }

    if (status === 401 || status === 404) {
      navigate('RegistrationForm', { email, fromCart });
    }
  }
}

function* getTermsAndPoliciesSaga({ payload }: Action<{ type: string }>) {
  const { type } = payload;

  try {
    const res: AxiosResponse<any> = yield call(() => authService.getTermsAndPolicies(type));

    if (res) {
      const { data } = res;
      yield put(getTermsAndPoliciesSuccess(data));
    }
  } catch (error) {
    reportService.reportError(error);
    yield put(getTermsAndPoliciesFailure(error));
  }
}

function* sendRegistrationSaga({
  payload: { firstName, lastName, password, email, fromCart },
}: Action<IUserAuth & { fromCart: boolean }>) {
  try {
    if (password) {
      yield call(() =>
        authService.signUp({
          email: email.toLowerCase(),
          first_name: firstName,
          last_name: lastName,
          password,
          confirmed_terms_and_conditions: true,
        }),
      );

      const res: AxiosResponse<any> = yield call(() => authService.getProfileByEmail(email.toLowerCase()));
      yield call(getAddressesSaga);

      if (res) {
        const { data } = res;

        yield call(() => submitSignInSaga({ type: '', payload: { email, password, fromCart } }));

        yield put(setIsAfterRegistration(true));
        yield put(sendEmailSuccess(data));

        const isInstalled: string = yield call(AsyncStorage.getItem, 'is_installed');

        if (isInstalled) {
          yield call(initProvidersSaga);
        }
      }
    }
  } catch (e) {
    reportService.reportError(e);
    yield put(sendEmailFailure({ e }));
  } finally {
    yield call(initProvidersSaga);

    const hasPush: string = yield call(AsyncStorage.getItem, 'hasPushNotifications');

    if (!hasPush || hasPush === 'false') {
      yield call(stopPushAppSaga);
    } else if (hasPush && hasPush === 'true') {
      yield call(startListeningToPush);
    }
  }
}

function* getProfileSaga(action?: Action<{ fromCart?: boolean }>) {
  try {
    const profile: AxiosResponse<any> = yield call(() => authService.getProfile());
    const setAutomaticalyLanguage: string = yield call(AsyncStorage.getItem, 'setAutomaticalyLanguage');

    if (profile) {
      const { data } = profile;

      if (action?.payload?.fromCart) {
        navigate('Cart');
      } else {
        navigate('Providers');
      }

      if (!setAutomaticalyLanguage || JSON.parse(setAutomaticalyLanguage) === true) {
        yield call(() =>
          changeLanguageSaga({
            type: '',
            payload: { title: 'Set automatically', translationKey: 'Set automatically' },
          }),
        );
      } else {
        yield put(setSelectedLanguage(data.language));
        yield call(() => languageService.setProfileLanguage(data.language));
      }

      yield put(sendEmailSuccess(data));

      yield all([call(getVesselsSaga), call(getOrderStatusSaga), call(getAddressesSaga), call(getUserInfoSaga)]);
    }
  } catch (error) {
    reportService.reportError(error);

    yield all([call(initLanguageGuestSaga), call(getGuestSaga)]);
  }
}

function* getGuestSaga() {
  try {
    const res: AxiosResponse<any> = yield call(() => guestService.getGuestToken());
    if (res) {
      const {
        data: { access_token, refresh_token },
      } = res;

      yield all([
        call(() => AsyncStorage.setItem('guest_token', access_token)),
        call(() => AsyncStorage.setItem('guest_refresh_token', refresh_token)),
        call(() => AsyncStorage.removeItem('user_token')),
        call(() => AsyncStorage.removeItem('refresh_token')),
      ]);
    }
  } catch (e) {
    reportService.reportError(e);
    yield put(getGuestTokenError(e));
  } finally {
    yield call(settingsAppSaga);
  }
}

function* submitSignInSaga({ payload: { email, password, fromCart } }: SubmitSignInType) {
  try {
    const res: AxiosResponse<any> = yield call(() => guestService.getUserToken(email.toLowerCase(), password));

    if (res) {
      const { access_token, refresh_token } = res.data;

      yield call(() => updateTokens({ refresh_token, access_token }));
      yield call(() => getProfileSaga({ type: '', payload: { fromCart } }));
    }
  } catch (error) {
    reportService.reportError(error);

    const {
      data: { error_description: errorDescription },
      status,
    } = error.response;

    if (status === 400 && errorDescription === 'Bad credentials') {
      yield put(onSubmitAuthActionError({ message: 'Wrong password' }));
      return;
    }

    if (status === 401 && errorDescription === 'Your account is locked. Reset your password to unlock the account') {
      yield put(onSubmitAuthActionError(null));
      navigate('BlockedAccountWarning');
      return;
    }

    yield put(onSubmitAuthActionError(error?.response?.data));
  }
}

function* logOutSaga() {
  try {
    const {
      data: { access_token: guest_token, refresh_token: guest_refresh_token },
    } = yield call(() => guestService.getGuestToken());

    yield all([
      call(() => AsyncStorage.removeItem('user_token')),
      call(() => AsyncStorage.removeItem('refresh_token')),
      call(() => AsyncStorage.setItem('guest_token', guest_token)),
      call(() => AsyncStorage.setItem('guest_refresh_token', guest_refresh_token)),
      call(() => AsyncStorage.removeItem('cart')),
    ]);
  } catch (err) {
    reportService.reportError(err);
  } finally {
    navigate('Welcome');
  }
}

function* updateAccountSaga({ payload }: UpdateAccountSuccessType) {
  try {
    const { firstName, lastName, email, imageID, language, phone_number } = payload;
    const userData: IAuthorization = yield select(getProfile);

    const edited: IUserResponse = {
      ...userData,
      email,
      first_name: firstName,
      image_id: imageID,
      language,
      last_name: lastName,
      phone_number: phone_number?.length ? phone_number : '',
    };

    yield call(() => authService.editProfile(edited));
    yield put(updateAccountSuccess(payload));
  } catch (error) {
    reportService.reportError(error);
    yield put(updateAccountError({ message: 'Update is failed' }));
  }
}

function* deleteAccountSaga() {
  try {
    yield call(() => authService.deleteProfile());
    yield call(logOutSaga);
  } catch (error) {
    reportService.reportError(error);
    yield put(updateAccountError({ message: 'Deletion is failed' }));
  }
}

function* changePasswordSaga({ payload }: Action<{ newPassword: string; password: string }>) {
  try {
    const { newPassword, password } = payload;

    const data = {
      current_password: password,
      new_password: newPassword,
    };

    yield call(() => authService.changePassword(data));
    navigate('EditAccount');
  } catch (error) {
    reportService.reportError(error);

    const res = error.response.data;

    if (res && res.message) {
      const { message } = res;

      if (message.includes('Current password does not match provided password')) {
        yield put(applyChangePasswordError({ message: 'Please, input correct current password' }));
      }

      if (message.includes('length must be')) {
        yield put(applyChangePasswordError({ message: 'New password should be at least 6 symbols' }));
      }
    }
  }
}

export function* updateTokens({ refresh_token, access_token }: ITokens) {
  try {
    yield all([
      call(() => AsyncStorage.removeItem('user_token')),
      call(() => AsyncStorage.removeItem('refresh_token')),
      call(() => AsyncStorage.setItem('user_token', access_token)),
      call(() => AsyncStorage.setItem('refresh_token', refresh_token)),
    ]);

    navigate('ProvidersNavigator');
  } catch (err) {
    reportService.reportError(err);
  }
}

function* resendActivationSaga({ payload }: Action<{ email: string }>) {
  try {
    const { email } = payload;

    yield call(() => authService.resendActivation(email));
    navigate('ConfirmationEmail');
  } catch (error) {
    reportService.reportError(error);
    yield put(resendActivationError({ message: 'Resend activation link is failed' }));
  }
}

function* resetAuthSaga() {
  yield all([call(() => AsyncStorage.removeItem('user_token')), call(() => AsyncStorage.removeItem('refresh_token'))]);
}

function* initLanguageGuestSaga() {
  try {
    const language: string = yield call(() => languageService.getLanguage());

    yield call(() => languageService.setProfileLanguage(language));
    yield put(setSelectedLanguage(language));
    yield put(changeLanguageSuccess());
  } catch (error) {
    reportService.reportError(error);
    yield put(changeLanguageError(error));
  }
}

function* bootstapSaga() {
  try {
    if (isIOS) {
      PushNotificationIOS.setApplicationIconBadgeNumber(0);
    }

    const userToken: string = yield call(AsyncStorage.getItem, 'user_token');
    const isInstalled: string = yield call(AsyncStorage.getItem, 'is_installed');
    const userIncompatible: string = yield call(AsyncStorage.getItem, 'userIncompatible');
    const hideIncompatible: boolean = JSON.parse(userIncompatible);
    const needUpdate: boolean = yield select(selectIsNeedToUpdate);

    if (!needUpdate) {
      if (hideIncompatible === true) {
        yield put(setUserIncompatible(true));
      }

      if (hideIncompatible === false) {
        yield put(setUserIncompatible(false));
      }

      if (!isInstalled) {
        yield put(setAfterInstallation(true));
      }

      if (isInstalled) {
        yield put(setAfterInstallation(false));
      }

      if (userToken) {
        yield call(getProfileSaga);
      }

      if (!userToken) {
        yield all([call(initLanguageGuestSaga), call(getGuestSaga)]);
      }
    }

    if (needUpdate) {
      yield call(initLanguageGuestSaga);
    }
  } catch (e) {
    reportService.reportError(e);
    yield call(logOutSaga);
  } finally {
    yield call(settingsAppSaga);

    SplashScreen.hide();
    const isInstalled: string = yield call(AsyncStorage.getItem, 'is_installed');

    if (isInstalled) {
      yield call(initProvidersSaga);
    }
  }
}

function* changeLanguageSaga({ payload: language }: Action<ILanguage>) {
  try {
    if (language.translationKey === 'Set automatically') {
      const deviceLanguage: string = yield call(languageService.getDeviceLanguage);
      const translationKey = languagesMapRevert[deviceLanguage] || languagesMapRevert.en;

      yield call(() => languageService.setProfileLanguage(translationKey));

      yield put(setSelectedLanguage(translationKey));
      yield put(applySettingsAction(translationKey));
      yield put(changeLanguageSuccess());

      yield call(AsyncStorage.setItem, 'setAutomaticalyLanguage', 'true');

      return;
    }

    yield call(() => languageService.setProfileLanguage(language.translationKey));
    yield put(setSelectedLanguage(language.translationKey));
    yield put(applySettingsAction(language.translationKey));
    yield put(changeLanguageSuccess());

    yield call(AsyncStorage.setItem, 'setAutomaticalyLanguage', 'false');
  } catch (error) {
    reportService.reportError(error);
    yield put(changeLanguageError(error));
  }
}

function* refreshAppSaga() {
  try {
    const userToken: string = yield call(AsyncStorage.getItem, 'user_token');

    if (userToken) {
      yield all([
        call(() => getOrdersSaga({ type: '', payload: { page: 0 } })),
        call(getOrderStatusSaga),
        call(startListeningToPush),
      ]);

      const order: IOrder | null = yield select(selectCurrentOrder);

      if (order) {
        yield put(getCurrentOrder({ orderId: order.id, providerId: order?.provider_id }));
      }
    }
  } catch (error) {
    reportService.reportError(error);
    yield put(changeLanguageError(error));
  }
}

function* showDeletedUserMessage({ payload }: Action<Error>) {
  try {
    const error: Error | null = yield select(({ auth: { error } }: IState) => error);
    yield put(unauthorizeAction());

    if (!error) {
      yield put(showDeletedUserMessageSuccess(payload));
    }
  } catch (e) {
    reportService.reportError(e);
  }
}

function* settingsAppSaga() {
  try {
    const res: AxiosResponse<any> = yield call(() => settingsService.getSettingsApp());

    if (res && res.data) {
      yield put(getAppSettingsSuccess(res.data));
      const { value, unit } = res.data.find(({ name }) => name === 'RecommendedShopRadius') || {};

      yield put(setSettingsAppDistance(unit === 'km' ? value * 1000 : value));
    }
  } catch (e) {
    yield put(getAppSettingsFailure(e));
    reportService.reportError(e);
  }
}

function* setDefaultPaymentMethodTypeSaga({ payload }: Action<PaymentMethodType>) {
  try {
    if (payload === PaymentMethodType.APPLE_PAY || payload === PaymentMethodType.GOOGLE_PAY) {
      yield call(() => authService.setDefaultPaymentMethodType(payload));
      yield put(setDefaultPaymentMethodSuccess(payload));
      yield put(setCartPaymentMethod({ type: PaymentType.STRIPE, paymentId: toNativeMethods[payload] }));
      return;
    }

    yield call(() => authService.setDefaultPaymentMethodType(payload));
  } catch (e) {
    reportService.reportError(e);
  }
}

function* getUserInfoSaga() {
  try {
    const isGuest: boolean = yield select(selectIsGuest);

    if (!isGuest) {
      yield all([
        call(getUserCardsSaga),
        call(getUserMessagesSaga),
        call(getNutritionsSettingsSaga),
        call(() => getUserFavoritesSaga({ type: '', payload: false })),
        call(getCartSaga),
        call(getStatisticsSaga),
      ]);
    }
  } catch (e) {
    reportService.reportError(e);
  }
}

export function* getAddressesSaga() {
  try {
    const addressesResponse: AxiosResponse<any> = yield call(userService.getAddresses);

    if (addressesResponse) {
      const addresses = addressesResponse?.data?.content || [];

      if (addresses.length) {
        const [firstAddress] = addresses;

        yield put(
          setAddress({
            firstName: firstAddress.first_name,
            secondName: firstAddress.last_name,
            address1: firstAddress.address,
            address2: firstAddress.address_2,
            zipCode: firstAddress.zip_code,
            city: firstAddress.city,
            floor: firstAddress.floor,
            company: firstAddress.company_name,
          }),
        );
      }

      return;
    }

    yield put(
      setAddress({
        firstName: '',
        secondName: '',
        address1: '',
        address2: '',
        zipCode: '',
        city: '',
        floor: '',
        company: '',
      }),
    );
  } catch (error) {
    reportService.reportError(error);
  }
}

export function* authSaga() {
  yield takeEvery(ACTIONS.SEND_EMAIL_REQUEST, sendEmailSaga);
  yield takeEvery(ACTIONS.SUBMIT_SIGNIN, submitSignInSaga);
  yield takeEvery(ACTIONS.LOG_OUT, logOutSaga);
  yield takeEvery(ACTIONS.SEND_REGISTRATION_DATA, sendRegistrationSaga);
  yield takeEvery(ACTIONS.DELETE_ACCOUNT, deleteAccountSaga);
  yield takeEvery(ACTIONS.UPDATE_ACCOUNT, updateAccountSaga);
  yield takeEvery(ACTIONS.CHANGE_PASSWORD, changePasswordSaga);
  yield takeEvery(ACTIONS.RESEND_ACTIVATION, resendActivationSaga);
  yield takeEvery(ACTIONS.RESET_AUTH, resetAuthSaga);
  yield takeEvery(ACTIONS.GET_TERMS_AND_POLICIES, getTermsAndPoliciesSaga);
  yield takeEvery(ACTIONS.CHANGE_LANGUAGE, changeLanguageSaga);
  yield takeEvery(ACTIONS.REFRESH_APP, refreshAppSaga);
  yield takeEvery(ACTIONS.SHOW_DELETED_USER_MESSAGE, showDeletedUserMessage);
  yield takeEvery(ACTIONS.GET_PROFILE, getProfileSaga);
  yield takeEvery(ACTIONS.SET_DEFAULT_PAYMENT_METHOD_TYPE, setDefaultPaymentMethodTypeSaga);
  yield takeEvery(ACTIONS.GET_APP_SETTINGS_REQUEST, settingsAppSaga);
  yield takeEvery(ACTIONS.BOOTSTRAP_APP, bootstapSaga);
  yield takeEvery(ACTIONS.GET_USER_INFO, getUserInfoSaga);
}
