import { ACTIONS } from 'core';
import { prepareProvider } from 'core/helpers';
import { call, takeLatest } from 'redux-saga/effects';
import { Action } from 'redux-actions';
import { providersService } from 'services/ProvidersService';
import { reportService } from 'services/ReportService';
import { navigate } from 'services/NavigationService';

export function* getProviderBySlugSaga({ payload }: Action<{ shopSlug: string; loadProviders: boolean }>) {
  try {
    const { shopSlug: slug, loadProviders } = payload;
    const res = yield call(() => providersService.getProviderBySlug(slug));

    if (res) {
      const provider = prepareProvider(res.data);
      navigate('Provider', { ...provider, loadProvidersAfterLink: loadProviders });
    }
  } catch (err) {
    reportService.reportError(err);
  }
}

export function* providersBySlugSaga() {
  yield takeLatest(ACTIONS.GET_PROVIDER_BY_SLUG, getProviderBySlugSaga);
}
