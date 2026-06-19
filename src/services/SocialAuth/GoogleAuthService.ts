import { BaseSocialAuthService } from './BaseSocialAuthService';
import { GoogleSignin, statusCodes } from '@react-native-community/google-signin';
import { GoogleUser } from 'core/types';
import { BaseService } from '../BaseService';
import { ISocialAuthRequest } from '../AuthService';

export interface IGoogleConfig {
  webClientId: string;
  offlineAccess: boolean;
  hostedDomain: string;
  loginHint: string;
  forceConsentPrompt: boolean;
  accountName: string;
  iosClientId: string;
}

class GoogleAuthSevice extends BaseSocialAuthService<IGoogleConfig> {
  public async login(): Promise<GoogleUser | undefined> {
    try {
      await GoogleSignin.hasPlayServices();

      const userInfo: GoogleUser = await GoogleSignin.signIn();

      return userInfo;
    } catch (error) {
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
      } else if (error.code === statusCodes.IN_PROGRESS) {
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        throw error;
      } else {
        throw error;
      }
    }
  }

  public configure() {
    GoogleSignin?.configure(this._config);
  }
}

export const googleAuthService = new GoogleAuthSevice();
