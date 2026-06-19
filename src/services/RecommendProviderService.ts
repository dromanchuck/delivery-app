import { BaseService } from './BaseService';
import { IRecommendProviderForm } from 'core/reducers/RecommendProviderReducer';

class RecommendProviderService extends BaseService {
  public async createRecommendation(recommendation: IRecommendProviderForm) {
    return this.post(`recommendations`, recommendation);
  }
}

export const recommendProviderService = new RecommendProviderService();
