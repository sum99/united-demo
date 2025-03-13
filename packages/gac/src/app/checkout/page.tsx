'use client';

import { Box } from '@mui/material';
import React, { useEffect, useState } from 'react';
import Footer from '@/components/pages/home/Footer';
import Header from '@/components/elements/AppBar/CsAppBar';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Image from 'next/image';
import Cards from '@public/icons/cards.png';
import Checkout from 'gac/src/components/pages/checkout/Checkout';
import Grid from '@mui/material/Grid';

export default function Booking() {
  const [bookingId, setBookingId] = useState<number | null>(null);

  useEffect(() => {
    const id = localStorage.getItem('bookingId');
    if (id) {
      setBookingId(+id);
    }
  }, []);

  return <div style={{ width: '100%', height: '100%', textAlign: 'center' }}>
        <Box sx={{
          height: '50vh',
          backgroundBlendMode: 'overlay',
          backgroundSize: 'cover',
          position: 'relative',
          width: '100%',
          backgroundImage: 'url("/sample/checkout.png")',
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
                    Checkout
                </CsTypography>
            </Box>
        </Box>

        <Box sx={{
          m: '5%',
          mx: { md: '20%', xs: '5%' },
          backgroundColor: 'secondary.main',
          p: 10,
          borderRadius: 3,
          minWidth: '300px',
          display: 'inline-block',
          textAlign: 'left',
        }}>

            <Grid container>
                <Grid item xs={12} md={10}>
                    <CsTypography size={'mediumLarge'} weight={'bold'} color={'primary.main'}>
                        Payment Info
                    </CsTypography>
                </Grid>
                <Grid item xs={12} md={2} container justifyContent="flex-end">
                    <Image src={Cards} alt={''} height={30}/>
                </Grid>
            </Grid>

            <Box mb={7}/>
            <Checkout bookingId={bookingId}/>
        </Box>
        <Footer mt={30}/>
    </div>;
}
