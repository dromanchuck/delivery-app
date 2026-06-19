import Config from 'react-native-config';

import { BaseService } from './BaseService';

class GuestService extends BaseService {
  private appendToForm(username: string, password: string) {
    const data = new FormData();

    data.append('grant_type', Config.GRANT_TYPE);
    data.append('scope', Config.SCOPE);
    data.append('username', username);
    data.append('password', password);

    return data;
  }

  protected async getHeaders() {
    const language = await this.getLanguage();

    return {
      headers: {
        Authorization: `Basic ${Config.GUEST_CREDENTIALS}`,
        'Content-Type': 'application/x-www-form-urlencoded',
        'Accept-Language': `${language}`,
      },
    };
  }

  public async getGuestToken() {
    const data = this.appendToForm(Config.USERNAME, Config.PASSWORD);

    return this.post('token', data);
  }

  public async getUserToken(username: string, password: string) {
    const data = this.appendToForm(username, password);

    return this.post('token', data);
  }

  public async refreshToken(refreshToken?: string) {
    const data = new FormData();

    data.append('scope', Config.SCOPE);
    data.append('refresh_token', refreshToken);
    data.append('grant_type', Config.GRANT_TYPE_REFRESH);

    return this.post('token', data);
  }
}

export const guestService = new GuestService();
