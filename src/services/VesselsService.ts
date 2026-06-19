import { BaseService } from './BaseService';

class VesselsService extends BaseService {
  async getVessels() {
    return this.get('vessels?size=50');
  }
  async getCurrentVessel(id: number) {
    return this.get(`vessels/${id}`);
  }
}

export const vesselsService = new VesselsService();
