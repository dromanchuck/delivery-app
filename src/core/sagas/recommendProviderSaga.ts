import { takeEvery, call, put, select } from 'redux-saga/effects';

import { recommendProviderService } from 'services/RecommendProviderService';
import { ACTIONS } from '../constants';
import { selectRecommendationProvider } from 'core/selectors';
import { setRecommendProviderFormAction, setConditionsParticipation } from 'core/reducers';
import { reportService } from 'services/ReportService';
import { authService } from 'services/AuthService';
import { createRecommendationProviderError, setRecommendation } from 'core/reducers/RecommendProviderReducer';
import { navigate } from 'services/NavigationService';

function* createRecommendationProviderSaga() {
  try {
    const { form } = yield select(selectRecommendationProvider);

    if (!form) {
      return;
    }

    const response = yield call(() => recommendProviderService.createRecommendation(form));

    yield put(setRecommendation(response.data));
    yield put(setRecommendProviderFormAction(null));
    navigate('Recommendation');
  } catch (error) {
    const { status, data } = error.response;
    yield put(createRecommendationProviderError(error));

    if (status == 400 && data?.resource_key === 'SHOP_RECOMMENDATIONS_LIMIT_EXCEEDED') {
      navigate('RecommendShopModal', { type: 'LIMIT_XCEEDED' });
      return;
    }

    reportService.reportError(error);
  }
}

function* getConditionsParticipationSaga() {
  try {
    const response = yield call(() => authService.getConditionsParticipation());
    if (response) {
      yield put(setConditionsParticipation(response.data));
    }
  } catch (error) {
    if (error?.response?.data?.status === 404) {
      yield put(
        setConditionsParticipation({
          content: `<p></p>`,
          type: '',
          valid_from: '',
        }),
      );
    }
    reportService.reportError(error);
  }
}

function* createRecommendationProviderIdSaga() {
  try {
    const { potentialShopId } = yield select(selectRecommendationProvider);

    if (!potentialShopId) {
      return;
    }
    const response = yield call(() => recommendProviderService.createRecommendation({ provider_id: potentialShopId }));

    yield put(setRecommendation(response.data));
    yield put(setRecommendProviderFormAction(null));
    navigate('Recommendation');
  } catch (error) {
    const { status, data } = error.response;
    if (status == 400 && data?.resource_key === 'SHOP_RECOMMENDATIONS_LIMIT_EXCEEDED') {
      navigate('RecommendShopModal', { type: 'LIMIT_XCEEDED' });
      return;
    }
    reportService.reportError(error);
  }
}

export function* recommendProviderSaga() {
  yield takeEvery(ACTIONS.CREATE_RECOMMENDATION_PROVIDER, createRecommendationProviderSaga);
  yield takeEvery(ACTIONS.GET_CONDITIONS_PARTICIPATION, getConditionsParticipationSaga);
  yield takeEvery(ACTIONS.CREATE_RECOMMENDATION_PROVIDER_ID, createRecommendationProviderIdSaga);
}
