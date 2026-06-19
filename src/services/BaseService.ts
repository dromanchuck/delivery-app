import axios from 'axios';
import AsyncStorage from '@react-native-community/async-storage';
import { getVersion } from 'react-native-device-info';
import i18next from 'i18next';

import { store, ACTIONS } from 'core';
import { navigate } from 'services/NavigationService';
import { languagesMap } from 'helpers';
import { refreshTokensService } from './RefreshService';
import { reportService } from 'services/ReportService';

interface ICredentials {
  URL: string;
}

export const projectAxios = axios.create();

projectAxios.interceptors.response.use(
  res => res,
  async error => {
    reportService.reportError(error);

    if (error.response.status >= 500) {
      navigate('ErrorScreen', { status: error.response.status });
      return Promise.reject(error);
    }

    const {
      status,
      data: { error: errorMessage, error_description: errorDescription, message, resource_key },
    } = error.response;

    if (status === 401 && resource_key === 'NOT_ACTIVATED_USER') {
      navigate('ActivateUserScreen');
      store.dispatch({ type: ACTIONS.SET_IS_ACTIVE_USER, payload: false });

      return Promise.reject(error);
    }

    if (status === 401 && errorMessage === 'invalid_token') {
      if (errorDescription.toLowerCase().indexOf('invalid refresh token') !== -1) {
        store.dispatch({ type: ACTIONS.LOG_OUT });

        return;
      }

      const { type } = await BaseService.getTokens();
      const isGuest = type === 'guest';
      const rts = new refreshTokensService(AsyncStorage);

      rts.setGuest(isGuest);

      return rts.resetTokenAndReattemptRequest(error);
    }

    if (status === 401 && errorMessage === 'unauthorized') {
      return Promise.reject(error);
    }

    if (status === 400 && errorMessage === 'invalid_scope') {
      store.dispatch({ type: ACTIONS.LOG_OUT });
    }

    if (status === 400 && message === 'Given user is deleted') {
      store.dispatch({ type: ACTIONS.SHOW_DELETED_USER_MESSAGE, payload: error?.response?.data });
    }

    if (status !== 401) {
      return Promise.reject(error);
    }
  },
);

export class BaseService {
  protected _credentials?: ICredentials;
  protected _prefix: string = '';

  public setCredentials(credentials: ICredentials): void {
    this._credentials = credentials;
  }

  protected getCurrentUrl(path: string): string {
    if (this.credentials) {
      return this.prefix ? `${this.credentials.URL}/${this.prefix}/${path}` : `${this.credentials.URL}/${path}`;
    }

    return `${this.prefix}/${path}`;
  }

  protected get credentials() {
    return this._credentials;
  }

  protected async getHeaders() {
    try {
      const { token } = await BaseService.getTokens();
      const language = await this.getLanguage();

      return {
        headers: {
          Authorization: `Bearer ${token}`,
          'Accept-Language': `${language || i18next.language}`,
          APP_VERSION: getVersion(),
        },
      };
    } catch (error) {
      throw error;
    }
  }

  public async getLanguage() {
    const language = await AsyncStorage.getItem('language');
    return language ? languagesMap[language] : 'en';
  }

  public static async getTokens() {
    const token = await AsyncStorage.getItem('user_token');
    const refresh = await AsyncStorage.getItem('refresh_token');

    if (token) {
      return { type: 'user', token, refresh };
    }

    const guestToken = await AsyncStorage.getItem('guest_token');
    const guestRefresh = await AsyncStorage.getItem('guest_refresh_token');

    return { type: 'guest', token: guestToken, refresh: guestRefresh };
  }

  public set prefix(prefix: string | undefined) {
    this._prefix = prefix || '';
  }

  public get prefix(): string | undefined {
    return this._prefix;
  }

  public async get(route: string) {
    const url: string = this.getCurrentUrl(route);
    const headers = await this.getHeaders();

    return await projectAxios.get(url, headers);
  }

  public async post(route: string, data?: any) {
    const url: string = this.getCurrentUrl(route);
    const headers = await this.getHeaders();

    return await projectAxios.post(url, data, headers);
  }

  public async put(route: string, data: any) {
    const url: string = this.getCurrentUrl(route);
    const headers = await this.getHeaders();
    return await projectAxios.put(url, data, headers);
  }

  public async patch(route: string, data: any) {
    const url: string = this.getCurrentUrl(route);
    const headers = await this.getHeaders();
    return await projectAxios.patch(url, data, headers);
  }

  public async remove(route: string) {
    const url: string = this.getCurrentUrl(route);
    const headers = await this.getHeaders();
    return await projectAxios.delete(url, headers);
  }
}
