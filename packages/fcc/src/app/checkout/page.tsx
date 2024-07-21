'use client';

import { Box } from '@mui/material';
import React, { useEffect } from 'react';
import Footer from 'gac/src/components/pages/home/Footer';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Image from 'next/image';
import Cards from '@public/icons/cards.png';
import SplitForm from 'gac/src/components/pages/checkout/SplitForm';
import Header from '@/components/elements/AppBar/CsAppBar';

export default function Booking() {
  const { booker } = useBooker();

  useEffect(() => {
    if (booker?.id) {
      setBookerId(booker?.id);
    }
  }, [booker?.id]);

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
          m: '5%', mx: '20%', backgroundColor: 'secondary.main', p: 10, borderRadius: 3, minWidth: '500px', display: 'inline-block', textAlign: 'left',
        }}>

            <Box sx={{ display: 'flex' }} >
                <Box sx={{ flexGrow: 1 }}>
                    <CsTypography size={'mediumLarge'} weight={'bold'} color={'primary.main'}>Payment Info</CsTypography></Box>
                <Box>
                    <Image src={Cards} alt={''} height={30}/>
                </Box>
            </Box>

            <Box mb={7}/>

          <SplitForm bookerId={bookerId}/>

        </Box>
        <Footer mt={30}/>
    </div>;
}
