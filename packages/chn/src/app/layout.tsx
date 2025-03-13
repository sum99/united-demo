import MuiWrapper from 'gac/src/theme/MuiWrapper';
import React from 'react';
import Localization from 'gac/src/components/system/Localization';
import { inter } from '@/theme/typography';
import AuthProvider from 'gac/src/providers/auth/AuthProvider';
import './global.css';
import { BookerProvider } from 'gac/src/providers/auth/BookerProvider';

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
                    <BookerProvider>
                      
                        {children}
                    </BookerProvider>
                </AuthProvider>
            </MuiWrapper>
        </Localization>
        </body>
        </html>
  );
}
