import { PERMISSIONS, request, check } from 'react-native-permissions';
import Geolocation from 'react-native-geolocation-service';

import { isIOS } from './PlatformService';
import { navigate } from './NavigationService';

const config = {
  enableHighAccuracy: true,
  timeout: 20000,
  maximumAge: 1000,
};

const locationPermission = isIOS ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;

export function getMyCoordinates() {
  return new Promise(async (resolve, reject) => {
    let status = await check(locationPermission);

    if (status === 'granted') {
      Geolocation.getCurrentPosition(
        position => {
          resolve(position.coords);
        },
        () => {
          reject(new Error('location'));
        },
        config,
      );
    } else {
      reject(new Error('location'));
    }
  });
}

export function getMyCoordinatesCheck() {
  return new Promise<void>(async (resolve, reject) => {
    let status = await check(locationPermission);

    if (status === 'granted') {
      resolve();
    } else {
      reject(new Error('location'));
    }
  });
}

export function getMyCoordinatesMapCheck() {
  return new Promise<void>(async (resolve, reject) => {
    let status = await check(locationPermission);

    status = await request(locationPermission);

    if (status === 'granted') {
      resolve();
    } else {
      reject(new Error('location'));
    }
  });
}

export function getMyCoordinatesForSaga() {
  return new Promise(async (resolve, reject) => {
    let status = await check(locationPermission);
    if (!isIOS && status === 'blocked') {
      navigate('ManagerNotificationModals', { modalType: 'modalGPS' });
    }
    if (isIOS && status === 'blocked') {
      reject(new Error('location'));
    } else {
      status = await request(locationPermission);

      if (status === 'granted') {
        Geolocation.getCurrentPosition(
          position => {
            resolve(position.coords);
          },
          () => {
            reject(new Error('location'));
          },
          config,
        );
      } else {
        reject(new Error('location'));
      }
    }
  });
}

export function getGPSBlockedPermission() {
  return new Promise(async (resolve, reject) => {
    const statusCheck = await check(locationPermission);

    const status = await request(locationPermission);

    if (statusCheck === 'denied' && status === 'blocked') {
      resolve('denied');
    }
    if (statusCheck === 'blocked' && status === 'denied') {
      resolve('denied');
    }
    if (statusCheck === 'blocked') {
      resolve('blocked');
    }
    if (statusCheck === 'denied' && status === 'granted') {
      resolve('granted');
    }

    reject(new Error('location'));
  });
}

export function getGPSPermission() {
  return new Promise(async (resolve, reject) => {
    let status = await check(locationPermission);

    status = await request(locationPermission);

    if (status === 'granted') {
      resolve(true);
    }

    reject(new Error('location'));
  });
}

export function getMyCoordinatesSaga() {
  return new Promise(async (resolve, reject) => {
    Geolocation.getCurrentPosition(
      position => {
        resolve(position.coords);
      },
      () => {
        reject(new Error('location'));
      },
      config,
    );
  });
}
