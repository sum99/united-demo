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
        console.log(a.data.accessToken);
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

  if (loading) {
    return (<FullLoader />);
  }
  return <>{children}</>;
}

export default function AuthWrapper({ children }: Props) {
  return (<AuthProvider>{children}</AuthProvider>);
}
