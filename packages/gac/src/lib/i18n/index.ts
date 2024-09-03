import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import Backend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';
import options from 'gac/src/lib/i18n/options';

export const initPromise = i18n.use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init(options);

export default i18n;

export function translate(key: string, option: object = {}): string {
  return i18n.t(key, option);
}
