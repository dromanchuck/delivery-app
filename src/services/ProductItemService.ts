import { BaseService } from './BaseService';

class ProductItemService extends BaseService {
  public async getProductItem(providerId: number, productId: number) {
    return this.get(`${providerId}/products/${productId}`);
  }
}

export const productItemService = new ProductItemService();
