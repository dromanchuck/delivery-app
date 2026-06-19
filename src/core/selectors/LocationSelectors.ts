import { IState } from '../types';

export const selectUserLocation = ({ map: { userLocation } }: IState) => userLocation;

export const selectLocationId = ({ map: { locationId } }: IState) => locationId;

export const selectDistance = ({ auth: { distance } }: IState) => distance;

export const selectRequestTypeProviders = ({ map: { requestTypeProviders } }: IState) => requestTypeProviders;

export const selectGpsAfterInfoScreen = ({ map: { gpsAfterInfoScreen } }: IState) => gpsAfterInfoScreen;

export const selectDeniedGPSStatus = ({ map: { deniedGPSStatus } }: IState) => deniedGPSStatus;
