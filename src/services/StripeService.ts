import Config from 'react-native-config';

import { BaseService } from './BaseService';

interface ICard {
  number: string;
  cvc: string;
  exp_month: number;
  exp_year: number;
  name: string;
}

class StripeService extends BaseService {
  protected async getHeaders() {
    return {
      headers: {
        Authorization: `Bearer ${Config.STRIPE_CREDENTIALS}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    };
  }

  public async createPaymentMethod({ number, cvc, exp_month, exp_year, name }: ICard) {
    return this.post(
      'payment_methods',
      `type=card&card[number]=${number}&card[exp_month]=${exp_month}&card[exp_year]=${exp_year}&card[cvc]=${cvc}&billing_details[name]=${name}`,
    );
  }

  public async createPaymentMethodWithToken(token: string) {
    return this.post('payment_methods', `type=card&card[token]=${token}`);
  }
}

export const stripeService = new StripeService();
