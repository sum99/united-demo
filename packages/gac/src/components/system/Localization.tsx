'use client';

import { useEffect, useState } from 'react';
import { initPromise } from 'gac/src/lib/i18n';
import FullLoader from 'gac/src/components/loaders/FullLoader';
import { LocalizationProvider, useLanguageChange } from '@/contexts/LocalizationContext/LocalizationContext';
import { LocalizationProvider as MuiLocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';
import moment from 'moment/moment';
import deLocale from 'moment/locale/de';
import esLocale from 'moment/locale/es';
import frLocale from 'moment/locale/fr';
import ptLocale from 'moment/locale/pt';
import jaLocale from 'moment/locale/ja';
import mrLocale from 'moment/locale/mr';
import arLocale from 'moment/locale/ar';
import zhCnLocale from 'moment/locale/zh-cn';
import ruLocale from 'moment/locale/ru';
import AdBlockerWarning from 'gac/src/components/elements/AdBlockerWarning';

const locales = {
  de: deLocale,
  es: esLocale,
  fr: frLocale,
  pt: ptLocale,
  ja: jaLocale,
  mr: mrLocale,
  ar: arLocale,
  'zh-cn': zhCnLocale,
  ru: ruLocale,
};

function DateLocalization({ children }: any) {
  const { selectedLanguage } = useLanguageChange();
  moment.updateLocale(selectedLanguage?.toLowerCase() ?? 'en', Object.values(locales));

  return <MuiLocalizationProvider
        dateAdapter={AdapterMoment}
        adapterLocale={selectedLanguage?.toLowerCase()}
    > {children}
    </MuiLocalizationProvider>;
}

function Localization({ children }: any) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initPromise.then(() => {
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (<FullLoader loading/>);
  }

  return (<LocalizationProvider>
        <AdBlockerWarning/>
        <DateLocalization>{children}</DateLocalization>
    </LocalizationProvider>);
}

export default Localization;
