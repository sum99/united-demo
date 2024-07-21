import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import { MenuItem } from '@mui/material';
import { Box } from '@/theme/proxy/material';
import Image from 'next/image';
import Popper from '@mui/material/Popper';
import Grow from '@mui/material/Grow';
import Paper from '@mui/material/Paper';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import MenuList from '@mui/material/MenuList';
import Stack from '@mui/material/Stack';
import Cookies from 'js-cookie';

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

const COOKIE_NAME = 'googtrans';

interface LanguageDescriptor {
    name: string;
    title: string;
    flagUrl: string; // URL to flag image
}

declare global {
    namespace globalThis {
        var __GOOGLE_TRANSLATION_CONFIG__: {
            languages: LanguageDescriptor[];
            defaultLanguage: string;
        };
    }
}

const LanguageSwitcher = () => {
  const [currentLanguage, setCurrentLanguage] = useState<string>();
  const [languageConfig, setLanguageConfig] = useState<any>();
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement>(null);

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = () => {
    setOpen(false);
  };

  function handleListKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'Tab') {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  }

  useEffect(() => {
    const browserLanguage = navigator.language;
    const existingLanguageCookieValue = Cookies.get(COOKIE_NAME);

    let languageValue;
    if (existingLanguageCookieValue) {
      const sp = existingLanguageCookieValue.split('/');
      if (sp.length > 2) {
        languageValue = sp[2];
      }
    }

    if (global.__GOOGLE_TRANSLATION_CONFIG__ && !languageValue) {
      for (const language of supportedLanguages) {
        if (language.name.toLowerCase().startsWith(browserLanguage)) {
          Cookies.set(COOKIE_NAME, `/en/${language.name}`);
          window.location.reload();
          break;
        }
      }
      if (!languageValue) {
        languageValue = global.__GOOGLE_TRANSLATION_CONFIG__.defaultLanguage;
      }
    }
    if (languageValue) {
      setCurrentLanguage(languageValue);
    }
    if (global.__GOOGLE_TRANSLATION_CONFIG__) {
      setLanguageConfig(global.__GOOGLE_TRANSLATION_CONFIG__);
    }
  }, []);

  const switchLanguage = (lang: string) => {
    Cookies.remove(COOKIE_NAME, { path: '/' });
    Cookies.remove(COOKIE_NAME, { path: '/', domain: '.globalairportconcierge.com' });
    Cookies.set(COOKIE_NAME, `/en/${lang}`);
    window.location.reload();
  };

  const handleLanguageChange = (newLanguage) => {
    switchLanguage(newLanguage.name);
  };

  if (!currentLanguage || !languageConfig) {
    return null;
  }

  return (
        <Stack direction="row" spacing={2} height={'3rem'}>
            <>
                {currentLanguage ? <Box onClick={handleToggle} ref={anchorRef} sx={{ cursor: 'pointer' }}>
                    <Image
                        style={{ margin: '10px 0px' }}
                        src={`/languages/${currentLanguage}.svg`}
                        alt="Language"
                        width={30}
                        height={30}
                    />
                </Box> : null}
                <Popper
                    open={open}
                    anchorEl={anchorRef.current}
                    role={undefined}
                    transition
                    disablePortal
                    sx={{ zIndex: '10' }}
                >
                    {({
                      TransitionProps,
                      placement,
                    }) => (
                        <Grow
                            {...TransitionProps}
                            style={{
                              transformOrigin:
                                    placement === 'bottom-start' ? 'left top' : 'left top',
                            }}
                        >
                            <Paper>
                                <ClickAwayListener onClickAway={handleClose}>
                                    <MenuList
                                        autoFocusItem={open}
                                        onKeyDown={handleListKeyDown}
                                    >

                                        {languageConfig.languages.map((option) => (
                                            <MenuItem
                                                key={option.name}
                                                selected={option.name === currentLanguage}
                                                onClick={() => handleLanguageChange(option)}
                                            >
                                                <Box mr={1}>
                                                    <Image
                                                        src={`/languages/${option.name}.svg`}
                                                        alt="Language"
                                                        width={25}
                                                        height={25}
                                                    /></Box>{option.title}
                                            </MenuItem>
                                        ))}
                                    </MenuList>
                                </ClickAwayListener>
                            </Paper>
                        </Grow>
                    )}
                </Popper>
            </>
        </Stack>
  );
};

export { LanguageSwitcher, COOKIE_NAME };
