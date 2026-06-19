import { appleAuth } from '@invertase/react-native-apple-authentication';

import { BaseSocialAuthService } from './BaseSocialAuthService';

import { AppleUser } from 'core/types';

interface IAppleConfig {}

class AppleAuthService extends BaseSocialAuthService<IAppleConfig> {
  public async login(): Promise<AppleUser | undefined> {
    try {
      const appleAuthRequestResponse: AppleUser = await appleAuth.performRequest({
        requestedOperation: appleAuth.Operation.LOGIN,
        requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
      });

      const credentialState = await appleAuth.getCredentialStateForUser(appleAuthRequestResponse.user);

      if (credentialState === appleAuth.State.AUTHORIZED) {
        return appleAuthRequestResponse;
      }
    } catch (err) {}
  }
}

export const appleAuthService = new AppleAuthService();
