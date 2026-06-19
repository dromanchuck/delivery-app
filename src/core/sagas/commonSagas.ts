import { race, call, takeEvery, take, takeLatest, debounce } from 'redux-saga/effects';

export function* takeEveryWithRace(action: string, saga: (...args: any) => Generator<any>, cancel: string) {
  yield takeEvery(action, function* (...args) {
    yield race({ task: call(saga, ...args), cancel: take(cancel) });
  });
}

export function* takeLatestWithRace(action: string, saga: (...args: any) => Generator<any>, cancel: string) {
  yield takeLatest(action, function* (...args) {
    yield race({ task: call(saga, ...args), cancel: take(cancel) });
  });
}

export function* debounceWithRace(action: string, saga: (...args: any) => Generator<any>, cancel: string) {
  yield debounce(300, action, function* (...args) {
    yield race({ task: call(saga, ...args), cancel: take(cancel) });
  });
}
