const languages = ['en', 'de', 'es', 'fr', 'pt', 'ja', 'mr', 'ar', 'zh-CN', 'ru'];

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

console.log(process.env.NEXT_PUBLIC_URL);
console.log(process.env.NEXT_PUBLIC_URL);
console.log(process.env.NEXT_PUBLIC_APP_NAME);

export default options;
