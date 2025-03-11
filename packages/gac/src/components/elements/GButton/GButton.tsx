'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';
import { LoadingButton, LoadingButtonProps } from '@/theme/proxy/lab';

interface CsButtonProps extends LoadingButtonProps {
    variable?: object;
    target?: string;
    noHover?: boolean;
}

declare module '@mui/material' {
    interface ButtonPropsColorOverrides {
        black: true;
        white: true;
    }
}

const GButton: React.FC<CsButtonProps> = ({
  children,
  variable,
  ...props
}: any) => {
  const { t } = useTranslation();
  const buttonChildren = typeof children === 'string' ? t((children ?? '').toString(), variable ?? {}) : children;

  return (<LoadingButton {...props}>{buttonChildren}</LoadingButton>);
};

export default GButton;
 