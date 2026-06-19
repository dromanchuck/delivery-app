import { IUserResponse, PaymentMethodType } from 'core/reducers';
import { BaseService } from './BaseService';
import { SocialTypes } from './SocialAuth';

interface IProfileRequest {
  email: string;
  first_name: string;
  last_name: string;
  password: string;
  confirmed_terms_and_conditions: boolean;
}

interface IChangePasswordData {
  current_password: string;
  new_password: string;
}

export interface ISocialAuthRequest {
  email: string | null;
  first_name: string | null;
  last_name: string | null;
  confirmed_terms_and_conditions: boolean | null;
  oauthUser: boolean | null;
  oAuthNetwork: SocialTypes;
  oauthUserId: string;
  token: string | null;
}

class AuthService extends BaseService {
  public async getProfile() {
    return this.get('profile');
  }

  public async editProfile(profile: IUserResponse) {
    return this.put('profile', profile);
  }

  public async deleteProfile() {
    return this.remove('profile');
  }

  public async changePassword(data: IChangePasswordData) {
    return this.put('password', data);
  }

  public async getProfileByEmail(email: string) {
    const url = `profiles/search?email=${email}`;

    return this.get(url);
  }

  public async signUp(profile: IProfileRequest) {
    return this.post('sign-up', profile);
  }

  public async resendActivation(email: string) {
    return this.put(`profile/activation/resending?email=${email}`, null);
  }

  public async getTermsAndPolicies(type: string) {
    return this.get(`terms?type=${type}`);
  }

  public async getConditionsParticipation() {
    return this.get('conditions-of-participation');
  }

  public async setDefaultPaymentMethodType(paymentMethodType: PaymentMethodType) {
    return this.post(`profile/default_payment_type?payment_type=${paymentMethodType}`);
  }
}

export const authService = new AuthService();
