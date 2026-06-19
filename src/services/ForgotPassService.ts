import { ISetNewPassword } from 'core';
import { BaseService } from './BaseService';

class ForgotPassService extends BaseService {
  public async sendEmail(email: string) {
    return this.post(`password/forgot?email=${email}`, {});
  }

  public async resetPassword(body: ISetNewPassword) {
    return this.post('password/reset', body);
  }
}

export const forgotPassService = new ForgotPassService();
