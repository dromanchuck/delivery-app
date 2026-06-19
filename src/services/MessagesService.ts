import { BaseService } from './BaseService';

class MessagesService extends BaseService {
  async getMessages() {
    return this.get('');
  }

  async deleteMessage(id: number) {
    return this.remove(String(id));
  }

  async viewMessage(id: number) {
    return this.put(`${id}/view`, null);
  }
}

export const messagesService = new MessagesService();
