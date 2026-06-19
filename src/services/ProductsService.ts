import { BaseService } from './BaseService';

interface IRateProduct {
  order_id: number;
  rating: number;
}

class ProductsService extends BaseService {
  public async getProductsExtras(productId: number) {
    return this.get(`${productId}/modifier_groups`);
  }

  public async addToFavorites(productId: number) {
    return this.post(`${productId}/favorites`, { productId });
  }

  public async removeFromFavorites(productId: number) {
    return this.remove(`${productId}/favorites`);
  }

  public async rateProduct(productId: number, data: IRateProduct) {
    return this.post(`${productId}/rating`, data);
  }
}

export const productsService = new ProductsService();
