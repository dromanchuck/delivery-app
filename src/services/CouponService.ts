import { BaseService } from './BaseService';

class CouponService extends BaseService {
  public async setAttachCoupon(code: string) {
    return this.post(``, { code });
  }

  public async getCoupons() {
    return this.get('');
  }

  public async getCouponById(id: number) {
    return this.get(`${id}`);
  }
}

export const couponService = new CouponService();
