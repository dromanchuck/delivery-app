import { BaseService } from './BaseService';
import { PaymentMethodType } from 'core';

class PaymentService extends BaseService {
  public async createOrderPayment(order_id: number, payment_intent_id: string) {
    return this.post(``, { order_id, payment_intent_id });
  }

  public async saveCard(cardId: string, isVisible: boolean, paymentMethodType: PaymentMethodType) {
    return this.post(`${cardId}/attach?is_visible=${isVisible}&payment_method_type=${paymentMethodType}`);
  }

  public async removeCard(cardId: string) {
    return this.post(`${cardId}/detach`);
  }

  public async getCards() {
    return this.get(``);
  }

  public async setDefaultPaymentMethod(cardId: string) {
    return this.post(`${cardId}/default`);
  }
}

export const paymentService = new PaymentService();
