import { ICartOrder } from 'core/helpers';

import { BaseService } from './BaseService';

class ShoppingCartService extends BaseService {
  public async calculateShoppingCart(order: ICartOrder) {
    return this.post('calculate', order);
  }

  public async createShoppingCart(order: ICartOrder) {
    return this.post('', order);
  }

  public async getShoppingCart(cartId: string) {
    return this.get(`${cartId}`);
  }

  public async calculateCoupons(order: ICartOrder) {
    return this.post('coupons/calculate', order);
  }
}

export const shoppingCartService = new ShoppingCartService();
