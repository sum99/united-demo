'use client';

import { Box } from '@/theme/proxy/material';
import React from 'react';
import TallLogo from '@/components/elements/Logos/TallLogo';

const SvgComponent = () => (
    <>
        <span
            style={{
              position: 'fixed',
              zIndex: 5000,
              top: 'calc( 50% - 50px)',
              left: 'calc( 50% - 85px)',
              margin: '-20px 0 0 -20px',
            }}>
    <TallLogo width={'96px'} color={'#70c4bd'}/>
  </span>
    </>
);

export default function FullLoader({ loading }: any): any {
  return (
        <Box className={loading ? 'full-loader' : ''}>
            <SvgComponent/>
        </Box>
  );
}
