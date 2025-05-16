'use client';

import { Box } from '@mui/material';
import React, { useEffect, useState } from 'react';
import Footer from '@/components/pages/home/Footer';
import Header from '@/components/elements/AppBar/CsAppBar';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Image from 'next/image';
import Cards from '@public/icons/cards.png';
import Checkout from 'gac/src/components/pages/checkout/Checkout';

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
          mx: '20%',
          backgroundColor: 'primary.main',
          p: 10,
          borderRadius: 3,
          minWidth: '500px',
          display: 'inline-block',
          textAlign: 'left',
        }}>

            <Box sx={{ display: 'flex' }}>
                <Box sx={{ flexGrow: 1 }}>
                    <CsTypography size={'mediumLarge'} weight={'bold'} color={'secondary.main'}>Payment
                        Info</CsTypography></Box>
                <Box>
                    <img alt={'alipay'} src={'/icons/alipay-logo.svg'} width={100}/>
                </Box>
            </Box>

            <Box mb={7}/>
            <Checkout bookingId={bookingId}/>
        </Box>
        <Footer mt={30}/>
    </div>;
}
