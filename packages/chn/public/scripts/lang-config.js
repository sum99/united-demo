// Define the supported languages and their codes
const supportedLanguages = [
  { title: 'English', name: 'en' },
  { title: 'Deutsch', name: 'de' },
  { title: 'Español', name: 'es' },
  { title: 'Français', name: 'fr' },
  { title: 'Português', name: 'pt' },
  { title: '日本語', name: 'ja' },
  { title: 'मराठी', name: 'mr' },
  { title: 'العربية', name: 'ar' },
  { title: '简体中文', name: 'zh-CN' },
  { title: 'Русский', name: 'ru' },
];

// Set the default language in your application
window.__GOOGLE_TRANSLATION_CONFIG__ = {
  languages: supportedLanguages,
  defaultLanguage: 'en',
};
