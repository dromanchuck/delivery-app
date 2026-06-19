import { Platform } from 'react-native';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';

class HapticFeedbackService {
  public async notificationSuccess() {
    const hapticOptions = {
      enableVibrateFallback: false,
      ignoreAndroidSystemSettings: true,
    };

    const hapticTriggerType = Platform.select({
      ios: 'notificationSuccess',
      android: 'impactMedium',
    });

    ReactNativeHapticFeedback.trigger(hapticTriggerType, hapticOptions);
  }
}

export const hapticFeedbackService = new HapticFeedbackService();
