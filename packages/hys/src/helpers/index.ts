import translate from '@/lib/i18n/backend';

async function getTitle(key: string, options: object = {}) {
  const { t } = await translate();

  return `${process.env.NEXT_APP_NAME} | ${t(key, options)}`;
}

export default getTitle;
