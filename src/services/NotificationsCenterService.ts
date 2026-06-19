import { BaseService } from './BaseService';

class NotificationsCenterService extends BaseService {
  async getNotificationsSettings() {
    return this.get(``);
  }

  async changeNewsLetter(value: boolean) {
    return this.put(`?isOptInNewsletter=${value}`, undefined);
  }
}

export const notificationsCenterService = new NotificationsCenterService();
