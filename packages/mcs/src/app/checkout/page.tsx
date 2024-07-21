'use client';

import {
  Box, Radio, RadioProps, TextField,
  Grid as GridMui,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import Footer from 'gac/src/components/pages/home/Footer';
import Header from '@/components/elements/AppBar/CsAppBar';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import { styled } from '@/theme/proxy/style';
import { Theme } from '@mui/system';
import GButton from 'gac/src/components/elements/GButton/GButton';
import Image from 'next/image';
import Cards from '@public/icons/cards.png';
import SplitForm from 'gac/src/components/pages/checkout/SplitForm';

const Grid = styled(GridMui)(({ theme }: { theme: Theme }) => ({
  '& input, label': {
    color: theme.palette.white.main,
  },
}));
export default function Booking() {
  const [bookerId, setBookerId] = useState<number|null>(null);

  useEffect(() => {
    const id = localStorage.getItem('bookingId');
    if (id) {
      setBookerId(+id);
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
                <Box mb={20} />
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
