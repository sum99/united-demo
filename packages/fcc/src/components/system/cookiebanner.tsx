'use client';

import Link from 'next/link';
import Box from '@mui/material/Box';
import { useEffect, useState } from 'react';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import GButton from 'gac/src/components/elements/GButton/GButton';
import { getLocalStorage, setLocalStorage } from '@/lib/storageHelper';

export default function CookieBanner() {
  const [cookieConsent, setCookieConsent] = useState(true);

  const handleSet = (value: boolean) => {
    setLocalStorage('cookie_consent', value);
    setCookieConsent(value);
  };

  useEffect(() => {
    setCookieConsent(!!getLocalStorage('cookie_consent', false));
  }, []);

  if (cookieConsent) {
    return null;
  }

  return <Box sx={{
    position: 'fixed',
    zIndex: 200,
    bottom: 20,
    width: '100%',
    px: '30%',
  }}>

        <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              backgroundColor: '#374151',
              p: '10px',
              px: '30px',
              borderRadius: '10px',
            }}>
            <Box pt={2}>
                <Link href="#" style={{ textDecoration: 'none' }}>
                    <CsTypography color={'white.main'}>
                        We use <b>cookies</b> on our site.
                    </CsTypography>
                </Link>
            </Box>
            <Box mr={3}/>
            <GButton variant="text" size="medium" onClick={() => handleSet(false)}>
                Decline
            </GButton>
            <Box mr={3}/>
            <GButton color={'secondary'} variant="contained" size="medium" onClick={() => handleSet(true)}>
                Allow Cookies
            </GButton>
        </Box>
    </Box>;
}
