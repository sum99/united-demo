'use client';

import React, { useState } from 'react';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Footer from 'gac/src/components/pages/home/Footer';
import { Box } from '@mui/material';
import Grid from '@mui/material/Grid';
import Image from 'next/image';
import Register from 'gac/src/components/pages/auth/Register';
import Header from '@/components/elements/AppBar/CsAppBar';

export default function Booking() {
  const [booker, setBooker] = useState(null);
  const handleBooker = (b: any) => {
    setBooker(b);
    localStorage.setItem('booker', JSON.stringify(b));
  };
  return <>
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
              height: '50vh;',
              width: '100%',
            }}>
                <Header/>
                <CsTypography size={'giant'} color={'white.main'} weight={'bold'} textAlign={'center'}
                              component={'div'}>
                    REGISTER
                </CsTypography>
            </Box>
        </Box>
        <Box sx={{
          padding: '6% 10% 0 10%',
          position: 'relative',
        }}>
            <Grid container spacing={10}>
                <Grid item md={6} textAlign={'left'}>
                    <CsTypography size={'large'} weight={'semiBold'} color={'primary.main'}>
                        Register Here
                    </CsTypography>
                    <Box mb={5}/>
                    <Register onChange={handleBooker} booker={booker} fcc saveLogins/>
                </Grid>
                <Grid item md={6} textAlign={'left'}>
                    <Image src={'/sample/about-1.png'} alt={''} height={500} width={500}/>
                </Grid>
            </Grid>
        </Box>
        <Footer mt={30}/>
    </>;
}
