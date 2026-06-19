import { Linking, Alert } from 'react-native';
import Config from 'react-native-config';
import { getSystemVersion, getSystemName, getVersion } from 'react-native-device-info';

const sendEmail = async (url: string, errorMessage: string) => {
  try {
    const supported = await Linking.canOpenURL(url);

    if (supported) {
      await Linking.openURL(url);
    }

    if (!supported) {
      Alert.alert(errorMessage);
    }
  } catch (error) {
    Alert.alert(errorMessage);
  }
};

export const sendToSupportEmail = (errorMessage: string) => {
  const bodyMessage =
    `App Version: ${getVersion()}` + '\n' + `Operating System: ${getSystemName()} ${getSystemVersion()}`;
  const subject = '';
  const error = errorMessage + `${Config.EMAIL_URL}`;
  const supportUrl = `mailto:${Config.EMAIL_URL}?cc=${subject}&body=${bodyMessage}`;

  sendEmail(supportUrl, error);
};

export const sendToFeedbackEmail = (errorMessage: string) => {
  const error = errorMessage + `${Config.EMAIL_URL}`;
  const supportUrl = `mailto:${Config.EMAIL_URL}`;

  sendEmail(supportUrl, error);
};

export const sendToEmail = (email: string) => {
  const supportUrl = `mailto:${email}`;

  sendEmail(supportUrl, 'Unfortunately it is not possible to open the link');
};
