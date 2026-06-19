import i18n from 'i18next';
import { SupportedLocales } from 'core/types';
import enTranslation from '../../locale/en.json';
import deTranslation from '../../locale/de.json';
import { NativeModules } from 'react-native';
import AsyncStorage from '@react-native-community/async-storage';

import { isIOS } from './PlatformService';

type ILanguageResources = { [key in SupportedLocales]: any };

const resources: ILanguageResources = {
  en: enTranslation,
  de: deTranslation,
};

export const languagesMap: { [key: string]: string } = {
  English: 'en',
  German: 'de',
};

export const languagesMapRevert: { [key: string]: string } = {
  en: 'English',
  de: 'German',
};

const getPartialTag = (languageCode: string, delimiter: string): string => {
  return languageCode.split(delimiter)[0];
};

export class LanguageService {
  async setLanguage(languageCode: string) {
    if (languageCode) {
      i18n.changeLanguage(languageCode);
      await AsyncStorage.setItem('language', languagesMapRevert[languageCode]);

      return;
    }

    i18n.changeLanguage(this.getDefaultLanguage());
    await AsyncStorage.setItem('language', this.getDefaultLanguage());
  }

  async setProfileLanguage(language: string) {
    const languageCode = languagesMap[language];
    await this.setLanguage(languageCode);
  }

  async resetLanguage() {
    const supportedDeviceLanguage = await this.getLanguage();
    i18n.changeLanguage(supportedDeviceLanguage);
    await AsyncStorage.setItem('language', languagesMapRevert[supportedDeviceLanguage]);
  }

  getDefaultLanguage() {
    return 'en';
  }

  getDeviceLanguage(): string {
    try {
      if (isIOS) {
        return NativeModules.SettingsManager.settings.AppleLocale
          ? getPartialTag(NativeModules.SettingsManager.settings.AppleLocale, '_')
          : getPartialTag(NativeModules.SettingsManager.settings.AppleLanguages[0], '-');
      }

      return getPartialTag(NativeModules.I18nManager.localeIdentifier, '_');
    } catch (e) {
      return this.getDefaultLanguage();
    }
  }

  getSupportedLanguages(): string[] {
    return Object.keys(resources);
  }

  async getLanguage() {
    const supportedLanguages = this.getSupportedLanguages();
    const deviceLanguage = this.getDeviceLanguage();
    const defaultLanguage = this.getDefaultLanguage();

    const savedLang = await AsyncStorage.getItem('language');

    if (savedLang) {
      return savedLang;
    }

    return supportedLanguages.includes(deviceLanguage)
      ? languagesMapRevert[deviceLanguage]
      : languagesMapRevert[defaultLanguage];
  }
}
export const languageService = new LanguageService();
