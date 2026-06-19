import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import enTranslation from './locale/en.json';
import deTranslation from './locale/de.json';

const resources = {
  en: enTranslation,
  de: deTranslation,
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
