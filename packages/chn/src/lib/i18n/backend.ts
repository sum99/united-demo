import i18next from 'i18next';
import Backend from 'i18next-http-backend';
import options from '@/lib/i18n/options';
import LanguageDetector from 'i18next-browser-languagedetector';

async function translate() {
  const i18n = i18next.createInstance();
  await i18n
    .use(LanguageDetector)
    .use(Backend)
    .init(options);

  return {
    t: i18n.t,
    i18n,
  };
}

export default translate;
