import { Image } from 'react-native-image-crop-picker';
import RNFetchBlob from 'rn-fetch-blob';

import { BaseService } from './BaseService';
import { IUpdateHabit } from 'core';
import qs from 'qs';

class UserService extends BaseService {
  public async getUserPreferences() {
    return this.get('custom-fields?type=INGREDIENT');
  }

  public async resetCustomField(id: number) {
    return this.remove(`custom-fields/${id}`);
  }

  public async updateCustomField(data: IUpdateHabit) {
    return this.put('custom-fields', data);
  }

  public async getUserMessages() {
    return this.get('messages');
  }

  public async getUserFavoritesProducts(page: number, providerId: number) {
    return this.get(`providers/${providerId}/products/favorites?page=${page}&size=20`);
  }

  public async getMoreFavoritesProviders({
    page,
    latitude,
    longitude,
  }: {
    latitude?: string;
    longitude?: string;
    page: number;
  }) {
    const config = {
      latitude,
      longitude,
      favorite: 'PROVIDERS_AND_PRODUCTS',
      size: 20,
      page,
    };

    const queryString = qs.stringify(config, { addQueryPrefix: true });
    return this.get(`providers${queryString}`);
  }

  public async getUserRatingsProducts(page: number, providerId: number) {
    return this.get(`products/rated?page=${page}&size=20&provider_id=${providerId}`);
  }

  public async getUserRatingsProviders(page: number) {
    return this.get(`providers/rated?page=${page}&size=20`);
  }

  public async getLanguages() {
    return this.get('languages');
  }

  public async getUserCustomFields(type: 'INGREDIENT' | 'NUTRITION' | 'ADDITIVE') {
    return this.get(`custom-fields?type=${type}`);
  }

  public async updateUserCustomFields(body: { custom_field_id: number; value: number | string }) {
    return this.put('custom-fields', body);
  }

  public async deleteUserCustomFields(type: 'INGREDIENT' | 'NUTRITION' | 'ADDITIVE') {
    return this.remove(`custom-fields?type=${type}`);
  }

  public async deleteUserCustomField(id: number) {
    return this.remove(`custom-fields/${id}`);
  }

  public async getCalories() {
    return this.get('profile/calories');
  }

  public async updateCalories(body: { daily_rate: number }) {
    return this.put('profile/calories', body);
  }

  public async deleteCalories() {
    return this.remove('profile/calories');
  }

  public async uploadAvatar({ filename, path, mime }: Image, email: string) {
    const { headers } = await this.getHeaders();
    const { URL } = this.credentials;

    return RNFetchBlob.fetch(
      'POST',
      `${URL}/api/images/upload`,
      { ...headers, 'Content-Type': 'multipart/form-data' },
      [
        { name: 'file', filename: `${filename}_${email}`, type: mime, data: RNFetchBlob.wrap(path) },

      ],
    );
  }

  public async getStatistics() {
    return this.get('profile/statistics');
  }

  public async getAddresses() {
    return this.get('profile/addresses');
  }
}

export const userService = new UserService();
