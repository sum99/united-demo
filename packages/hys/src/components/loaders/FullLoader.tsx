'use client';

import React from 'react';
import { LinearProgress } from '@mui/material';
import TallLogo from '@/components/elements/Logos/TallLogo';
import { Box } from '@/theme/proxy/material';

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
            <TallLogo minWidth={'96px'} color={'#70c4bd'}/>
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
