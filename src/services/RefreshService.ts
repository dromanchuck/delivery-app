import axios, { AxiosError, AxiosInstance } from 'axios';
import AsyncStorage, { AsyncStorageStatic } from '@react-native-community/async-storage';

import { guestService } from './GuestService';
import { projectAxios } from './BaseService';

const mutex: { isAlreadyFetchingAccessToken: boolean; subscribers: Function[] } = {
  isAlreadyFetchingAccessToken: false,
  subscribers: [],
};

class RefreshTokens {
  private guest?: boolean;
  private storage: AsyncStorageStatic;
  private error?: AxiosError;

  public constructor(storage: AsyncStorageStatic) {
    this.guest = undefined;
    this.storage = storage;
    this.error = undefined;
  }

  public setGuest(isGuest: boolean) {
    this.guest = isGuest;
  }

  public async resetTokenAndReattemptRequest(error: AxiosError) {
    try {
      const { response: errorResponse } = error;
      this.error = error;
      const resetToken = this.guest
        ? await AsyncStorage.getItem('guest_refresh_token')
        : await AsyncStorage.getItem('refresh_token');

      if (!resetToken || !errorResponse) {
        return Promise.reject(error);
      }

      const promise = this.retryOriginalRequest();

      if (!mutex.isAlreadyFetchingAccessToken) {
        mutex.isAlreadyFetchingAccessToken = true;
        const response = await guestService.refreshToken(resetToken);

        if (!response.data) {
          return Promise.reject(error);
        }

        const { access_token, refresh_token } = response.data;
        this.storage.setItem(this.guest ? 'guest_token' : 'user_token', access_token); // save the newly refreshed token for other requests to use
        this.storage.setItem(this.guest ? 'guest_refresh_token' : 'refresh_token', refresh_token); // save the newly refreshed token for other requests to use
        mutex.isAlreadyFetchingAccessToken = false;
        onAccessTokenFetched(access_token);
      }
      return promise;
    } catch (err) {
      return Promise.reject(err);
    }
  }

  private async retryOriginalRequest() {
    const that = this;
    return new Promise((resolve) => {
      if (this.error && this.error.response) {
        const { config } = this.error.response;

        this.addSubscriber((access_token: string) => {
          config.headers.Authorization = 'Bearer ' + access_token;
          resolve(projectAxios(config));
        });
      }
    });
  }

  private addSubscriber(callback: Function) {
    mutex.subscribers.push(callback);
  }
}

const onAccessTokenFetched = (access_token: string) => {
  mutex.subscribers.forEach((callback) => callback(access_token));
  mutex.subscribers = [];
};

export const refreshTokensService = RefreshTokens;
