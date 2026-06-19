import { takeEvery, call, put } from 'redux-saga/effects';
import { Action } from 'redux-actions';

import { ACTIONS } from 'core/constants';
import { setCurrentVessel, setVessels } from 'core/reducers/VesselsReducer';
import { reportService } from 'services/ReportService';
import { vesselsService } from 'services/VesselsService';

export function* getVesselsSaga() {
  try {
    const { data } = yield call(() => vesselsService.getVessels());

    const { lostVessels, rentedVessels } = data.content.reduce(
      (acc, vessel) => {
        return vessel?.status === 'LOST'
          ? { lostVessels: [...acc.lostVessels, vessel], rentedVessels: acc.rentedVessels }
          : { rentedVessels: [...acc.rentedVessels, vessel], lostVessels: acc.lostVessels };
      },
      {
        lostVessels: [],
        rentedVessels: [],
      },
    );

    yield put(setVessels([...rentedVessels, ...lostVessels]));
  } catch (error) {
    reportService.reportError(error);
  }
}

function* getCurrentVesselSaga({ payload: id }: Action<number>) {
  try {
    const { data } = yield call(() => vesselsService.getCurrentVessel(id));

    yield put(setCurrentVessel(data));
  } catch (error) {
    reportService.reportError(error);
  }
}

export function* vesselsSaga() {
  yield takeEvery(ACTIONS.GET_VESSELS, getVesselsSaga);
  yield takeEvery(ACTIONS.GET_CURRENT_VESSEL, getCurrentVesselSaga);
}
