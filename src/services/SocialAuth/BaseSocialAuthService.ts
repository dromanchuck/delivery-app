import { BaseService } from '../BaseService';
import { ISocialAuthRequest } from 'services/AuthService';

export abstract class BaseSocialAuthService<T> extends BaseService {
  protected _config?: T;

  public setConfig(config: T): void {
    this._config = config;
  }

  public async signUp(config: ISocialAuthRequest) {
    const url: string = '';
    return this.post(url, config);
  }

  public login(): void {}
}
