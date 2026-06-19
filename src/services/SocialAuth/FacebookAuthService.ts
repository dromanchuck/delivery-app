import { LoginManager, AccessToken } from 'react-native-fbsdk-next';

import { BaseSocialAuthService } from './BaseSocialAuthService';
import { IFacebookUser, IFacebookResponseUser } from 'core/types';

export interface IGoogleConfig {
  webClientId: string;
  offlineAccess: boolean;
  hostedDomain: string;
  loginHint: string;
  forceConsentPrompt: boolean;
  accountName: string;
  iosClientId: string;
}

class FacebookAuthService extends BaseSocialAuthService<IGoogleConfig> {
  public async login(): Promise<IFacebookUser | undefined> {
    const initUser = async (token: string) => {
      const { name, id, email }: IFacebookResponseUser = await (
        await fetch('https://graph.facebook.com/v2.5/me?fields=email,name&access_token=' + token)
      ).json();

      const [first_name, last_name] = name.split(' ');
      return {
        id,
        first_name,
        last_name,
        email,
        token,
      };
    };

    LoginManager.logOut();
    const { isCancelled } = await LoginManager.logInWithPermissions(['public_profile', 'email']);

    if (!isCancelled) {
      const accessTokenResult = await AccessToken.getCurrentAccessToken();
      if (accessTokenResult) {
        return await initUser(accessTokenResult.accessToken);
      }
    }
  }
}

export const facebookAuthService = new FacebookAuthService();
