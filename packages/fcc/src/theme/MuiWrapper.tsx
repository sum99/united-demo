'use client';

import { CssBaseline, ThemeProvider } from '@mui/material';
import React, { ReactNode } from 'react';
import theme from '@/theme';

type Props = {
    children: ReactNode
}

const MuiWrapper = ({ children }: Props) => (<>
    <ThemeProvider theme={theme('light')}>
        <CssBaseline/>
        {children}
    </ThemeProvider>
</>);

export default MuiWrapper;
