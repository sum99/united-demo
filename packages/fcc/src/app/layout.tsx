import MuiWrapper from '@/theme/MuiWrapper';
import React from 'react';
import Localization from '@/components/system/Localization';
import { inter } from '@/theme/typography';
import AuthProvider from '@/providers/auth/AuthProvider';
import Script from 'next/script';
import './global.css';

export async function generateMetadata() {
  return {
    title: process.env.NEXT_PUBLIC_APP_NAME,
    description: process.env.NEXT_PUBLIC_APP_DESCRIPTION,
  };
}

export default function RootLayout({ children }: { children: React.ReactNode, params: any }) {
  return (
        <html lang={'en'}>
        <body suppressHydrationWarning={true} className={inter.className}>
        <Localization>
            <MuiWrapper>
                <AuthProvider>
                    {children}
                </AuthProvider>
            </MuiWrapper>
        </Localization>
        </body>
        </html>
  );
}
