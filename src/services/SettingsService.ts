import { BaseService } from './BaseService';

class SettingsService extends BaseService {
  public async getSettingsApp() {
    return this.get('app');
  }
}

export const settingsService = new SettingsService();
