'use client';

import React from 'react';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Footer from '@/components/pages/home/Footer';
import { Box } from '@mui/material';
import Header from '@/components/elements/AppBar/CsAppBar';

export default function Booking() {
  return <>
        <Box>
            <Box sx={{
              top: 0,
              height: '65vh;',
              width: '100%',
            }}>
                <Header/>
                <Box mb={20} sx={{ padding: '30px 0 0 10%' }}>
                    <Box sx={{
                      borderBottom: 'solid 2px',
                      borderColor: '#005daa',
                      display: 'inline-block',
                      pb: '1rem',
                      mb: '1rem',
                    }}>
                        <CsTypography size={'regular'} weight={'semiBold'} textTransform={'underline'} color={'grey.800'}>
                            Contact us
                        </CsTypography>
                    </Box>
                    <CsTypography size={'small'} component={'div'} color={'primary.dark'}>
                        We offer 24-hour support. Please email us at united@globalairportconcierge.com, complete the
                        form or call +1-866-662-4952.
                    </CsTypography>
                </Box>
            </Box>
        </Box>

        <Footer mt={30}/>
    </>;
}
