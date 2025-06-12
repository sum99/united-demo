const languages = ['en', 'de', 'es', 'fr', 'pt', 'ja', 'mr', 'ar', 'zh-CN', 'ru','hi','ta','te','ml','kn'];

const options = {
  fallbackLng: 'en',
  saveMissing: false,
  debug: false,
  supportedLngs: languages,
  react: {
    useSuspense: false,
  },
  backend: {
    loadPath: `${process.env.NEXT_PUBLIC_URL}/locales/{{lng}}/{{ns}}.json`,
  },
};

export default options;
