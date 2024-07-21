'use client';

import React from 'react';
import { LinearProgress } from '@mui/material';
import { Box } from '@/theme/proxy/material';
import Image from 'next/image';

const SvgComponent = () => (
    <>
        <div
            style={{
              position: 'fixed',
              zIndex: 5000,
              top: 'calc( 50% - 50px)',
              margin: '-20px 0 0 -20px',
              width: '100%',
              textAlign: 'center',
            }}>
            <Image src={'/mini-logo.png'} width={100} height={100} alt={''} />
            <Box />
            <Box sx={{ width: '20%', display: 'inline-block', marginTop: '30px' }}>
                <LinearProgress />
            </Box>
        </div>
    </>
);

export default function FullLoader({ loading }: any): any {
  return <SvgComponent/>;
}
