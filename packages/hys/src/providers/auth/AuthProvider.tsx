'use client';

import React, { ReactNode, useEffect, useState } from 'react';
import request from 'gac/src/services/request';
import FullLoader from 'gac/src/components/loaders/FullLoader';

interface Props {
    children: ReactNode;
}

function AuthProvider({ children }: Props) {
  const [loading, setLoading] = useState(false);

  const auth = () => {
    setLoading(true);
    return request({
      route: '/api/auth/login',
      method: 'GET',
      requestType: 'form-data',
      responseCallback: (a) => {
        localStorage.setItem('token', a.data.accessToken);
        setLoading(false);
      },
    });
  };

  useEffect(() => {
    if (!localStorage.getItem('token') && !loading) {
      auth();
    }
  }, []);

  /* const { status } = useSession();
      const pathname = usePathname();
      const router = useRouter();

      const authenticatedNeed = onlyAuth.some((path: string) => pathname.startsWith(path));
      const unauthenticatedNeed = onlyPublic.some((path: string) => pathname.startsWith(path));

      if (status === 'loading') {
        return (<FullLoader loading/>);
      }

      if (authenticatedNeed && status === 'unauthenticated') {
        // router.replace('/login');
        // return <></>;
      }

      if (unauthenticatedNeed && status === 'authenticated') {
        router.replace(defaultAuthPath);
        // return <></>;
      } */
  if (loading) {
    return (<FullLoader/>);
  }
  return <>{children}</>;
}

export default function AuthWrapper({ children }: Props) {
  return (
        // <SessionProvider>
        <AuthProvider>{children}</AuthProvider>
        // </SessionProvider>å
  );
}
