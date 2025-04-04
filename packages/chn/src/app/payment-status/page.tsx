'use client';

import { Box, Container } from '@mui/material';
import React, { useEffect, useState } from 'react';
import Footer from '@/components/pages/home/Footer';
import Header from '@/components/elements/AppBar/CsAppBar';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import { useSearchParams } from 'next/navigation';
import request from 'gac/src/services/request';

export default function Booking() {
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();
  const data = Object.fromEntries(searchParams.entries());
  const [booking, setBooking]: any = useState({});
  const validate = () => {
    setLoading(true);

    return request({
      path: 'alipay/return',
      method: 'POST',
      data,
    })
      .then((res) => {
        setBooking(res.data.data.booking);
      })
      .catch((error) => {
        setBooking(null);
        // window.location.replace('/');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    validate();
  }, []);

  if (loading || !booking) {
    return (<Container sx={{ mt: 30 }}>Loading...</Container>);
  }

  return <div style={{ width: '100%', height: '100%', textAlign: 'center' }}>
        <Box sx={{
          height: '30vh',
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
              height: '30vh;',
              width: '100%',
            }}>
                <Header/>
            </Box>
        </Box>

        <Box color={'white.main'}
             sx={{
               m: '5%',
               mx: '20%',
               backgroundColor: 'secondary.light',
               p: 10,
               borderRadius: 3,
               width: '600px',
               display: 'inline-block',
               textAlign: 'center',
             }}>
            <CsTypography size={'medium'} weight={'bold'}>Thank You for Choosing Global Airport
                Concierge!</CsTypography>

            <Box mb={5}/>

            <CsTypography> Your booking has been successfully completed.</CsTypography>
            <Box mb={3}/>
            <CsTypography>Your booking confirmation will be emailed to you shortly.</CsTypography>
            <Box mb={7}/>
            <CsTypography weight={'bold'}>
                Need any help? Our Customer Service Support team is available 24 hours a day, 365 days a year!
            </CsTypography>
            <Box mb={5}/>

            <CsTypography>
                Contact us:<br/>
                US: +1-866-662-4952<br/>
                UK: +44-8000-124-007<br/>
                IN: +91-000-800-919-0604<br/>
            </CsTypography>

        </Box>
        <Footer mt={10}/>
    </div>;
}
