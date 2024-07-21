'use client';

import { useEffect } from 'react';
import { translate } from '@/lib/i18n';

const TitleUpdater = ({ title, variable, append }: { title: string, variable?: object, append?: string }) => {
  useEffect(() => {
    document.title = `${process.env.NEXT_PUBLIC_APP_NAME} | ${translate(title, variable ?? {})} ${append}`;
  }, [append, title, variable]);

  return null;
};

export default TitleUpdater;
