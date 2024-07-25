import React, {
  createContext, useContext, useEffect, useMemo, useState,
} from 'react';
import i18n from '@/lib/i18n/index';

interface LocalizationContextProps {
    selectedLanguage?: string;
    changeLanguage: (language: string) => void;
}

const LocalizationContext = createContext<LocalizationContextProps | undefined>(undefined);

export function LocalizationProvider({ children }: React.PropsWithChildren<any>) {
  const [selectedLanguage, setSelectedLanguage] = useState<string>();

  function changeLanguage(language: string): Promise<void> {
    return i18n.changeLanguage(language).then(() => {
      setSelectedLanguage(language);
    });
  }

  useEffect(() => {
    setSelectedLanguage(i18n.language);
  }, []);

  const contextValue = useMemo(() => ({
    selectedLanguage,
    changeLanguage,
  }), [selectedLanguage]);

  return (
        <LocalizationContext.Provider value={contextValue}>
            {children}
        </LocalizationContext.Provider>
  );
}

export function useLanguageChange(): LocalizationContextProps {
  const context = useContext(LocalizationContext);

  if (!context) {
    throw new Error('useLanguageChange must be used within a LanguageProvider');
  }

  return context;
}
