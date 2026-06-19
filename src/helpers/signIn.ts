import { isIOS } from '../services/PlatformService';
import Config from 'react-native-config';

export const getGoogleConfig = () => {
  const webClientId = isIOS ? Config.GOOGLE_CLIENT_ID_IOS : Config.GOOGLE_CLIENT_ID_ANDROID;
  return {
    webClientId,
    offlineAccess: true,
    hostedDomain: '',
    loginHint: '',
    forceConsentPrompt: false,
    accountName: '',
    // iosClientId: Config.GOOGLE_CLIENT_ID_IOS,
  };
};
