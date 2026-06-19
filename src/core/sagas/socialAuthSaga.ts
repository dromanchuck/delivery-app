import { takeEvery, call, put } from 'redux-saga/effects';
import { Action } from 'redux-actions';

import { ACTIONS } from '../constants';
import { googleAuthService, SocialTypes, appleAuthService, facebookAuthService } from 'services/SocialAuth';
import { GoogleUser, AppleUser, IFacebookUser } from '../types';
import { ISocialAuthRequest } from 'services/AuthService';
import { updateTokens } from './authSaga';
import { sendEmailFailure, getProfileAction } from 'core/reducers';
import { reportService } from 'services/ReportService';

type SocialAuthPayload = Action<{ fromCart: boolean }>;

function* signInWithGoogleSaga({ payload: { fromCart } }: SocialAuthPayload) {
  try {
    const userInfo: GoogleUser | undefined = yield call(googleAuthService.login);

    if (userInfo) {
      const {
        user: { id: oauthUserId, givenName: first_name, email, familyName: last_name },
        idToken: token,
      } = userInfo;

      if (first_name && last_name && token) {
        const authConfig: ISocialAuthRequest = {
          email,
          first_name,
          last_name,
          confirmed_terms_and_conditions: true,
          oauthUser: true,
          oAuthNetwork: SocialTypes.Google,
          oauthUserId,
          token,
        };

        const result = yield call(() => googleAuthService.signUp(authConfig));

        if (result && result.data) {
          const { access_token, refresh_token } = result.data;

          yield call(() => updateTokens({ access_token, refresh_token }));
          yield put(getProfileAction({ fromCart }));
        }
      }
    }
  } catch (err) {
    reportService.reportError(err);
    yield put(sendEmailFailure(err));
  }
}

function* signInWithAppleSaga({ payload: { fromCart } }: SocialAuthPayload) {
  try {
    const userInfo: AppleUser | undefined = yield call(appleAuthService.login);

    if (userInfo) {
      const { user: oauthUserId, fullName, identityToken: token, email } = userInfo;

      if (fullName) {
        const { familyName: last_name, givenName: first_name } = fullName;

        const authConfig: ISocialAuthRequest = {
          email,
          first_name,
          last_name,
          confirmed_terms_and_conditions: true,
          oauthUser: true,
          oAuthNetwork: SocialTypes.Apple,
          oauthUserId,
          token,
        };

        const result = yield call(() => appleAuthService.signUp(authConfig));

        if (result && result.data) {
          const { access_token, refresh_token } = result.data;

          yield call(() => updateTokens({ access_token, refresh_token }));
          yield put(getProfileAction({ fromCart }));
        }
      }
    }
  } catch (err) {
    reportService.reportError(err);
  }
}

function* signInWithFacebookSaga({ payload: { fromCart } }: SocialAuthPayload) {
  try {
    const userInfo: IFacebookUser | undefined = yield call(facebookAuthService.login);

    if (userInfo) {
      const { first_name, last_name, token, email, id: oauthUserId } = userInfo;

      const authConfig: ISocialAuthRequest = {
        email,
        first_name,
        last_name,
        confirmed_terms_and_conditions: true,
        oauthUser: true,
        oAuthNetwork: SocialTypes.Facebook,
        oauthUserId,
        token,
      };

      const result = yield call(() => facebookAuthService.signUp(authConfig));

      if (result && result.data) {
        const { access_token, refresh_token } = result.data;

        yield call(() => updateTokens({ access_token, refresh_token }));
        yield put(getProfileAction({ fromCart }));
      }
    }
  } catch (err) {
    reportService.reportError(err);
  }
}
export function* socialAuth() {
  yield takeEvery(ACTIONS.SIGN_IN_WITH_GOOGLE, signInWithGoogleSaga);
  yield takeEvery(ACTIONS.SIGN_IN_WITH_APPLE, signInWithAppleSaga);
  yield takeEvery(ACTIONS.SIGN_IN_WITH_FACEBOOK, signInWithFacebookSaga);
}
