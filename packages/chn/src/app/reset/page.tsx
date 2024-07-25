'use client';

import React from 'react';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Footer from 'gac/src/components/pages/home/Footer';
import { Box } from '@mui/material';
import Header from '@/components/elements/AppBar/CsAppBar';
import Reset from 'gac/src/components/pages/auth/Reset';

export default function Page() {
  return (
        <>
            <Box sx={{
              height: '50vh',
              backgroundBlendMode: 'overlay',
              backgroundSize: 'cover',
              position: 'relative',
              width: '100%',
              backgroundImage: 'url("/sample/booking-details.png")',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
              },
            }}>
                <Box sx={{
                  backgroundColor: '#02151BB2',
                  position: 'absolute',
                  top: 0,
                  height: '50vh',
                  width: '100%',
                }}>
                    <Header/>
                    <CsTypography size={'giant'} color={'white.main'} weight={'bold'} textAlign={'center'}
                                  component={'div'}>
                        RESET PASSWORD
                    </CsTypography>
                </Box>
            </Box>
            <Box sx={{
              padding: '6% 10% 0 10%',
              position: 'relative',
            }}>
                <CsTypography size={'large'} weight={'semiBold'} color={'primary.main'}>Reset Password
                    Here</CsTypography>
                <Box mb={5}/>
                <CsTypography>Welcome back to your account</CsTypography>
                <Reset/>
            </Box>
            <Footer mt={30}/>
        </>
  );
}
