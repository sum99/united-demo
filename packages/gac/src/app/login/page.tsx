'use client';

import React, { useState } from 'react';
import CsTypography from '@/components/elements/CsTypography/CsTypography';
import Footer from '@/components/pages/home/Footer';
import { Alert, Box, TextField } from '@mui/material';
import Header from '@/components/elements/AppBar/CsAppBar';
import Grid from '@mui/material/Grid';
import Image from 'next/image';
import { translate } from '@/lib/i18n';
import GButton from '@/components/elements/GButton/GButton';
import CsLink from '@/components/elements/CsLink/CsLink';

export default function Booking() {
  const [errors, setErrors] = useState(null);
  const [booker, setBooker] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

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
            <CsTypography size={'large'} weight={'semiBold'} color={'primary.main'}>Login Here</CsTypography>
            <Box mb={5}/>
            <CsTypography>Welcome back to your account</CsTypography>
            <Grid container spacing={10} mt={5}>
                <Grid item md={6} textAlign={'left'}>
                    <Grid container spacing={8}>
                        <Grid md={12} item>
                            <TextField
                                variant="standard"
                                label={<CsTypography>{translate('Email*')}</CsTypography>}
                                placeholder={translate('name@example.com')}
                                color={'secondary'}
                                fullWidth
                                size={'medium'}
                                name="email"
                            />
                        </Grid>
                        <Grid md={12} item>
                            <TextField
                                type="password"
                                variant="standard"
                                label={<CsTypography>{translate('Password*')}</CsTypography>}
                                placeholder={'****'}
                                color={'secondary'}
                                fullWidth
                                size={'medium'}
                                name="password"
                            />
                        </Grid>
                    </Grid>
                    <Box textAlign='right' mt={2}>
                        <CsLink href={'/forgot'}>Forgot Password</CsLink>
                    </Box>
                    <Box my={10}>
                        {success ? <Alert color={'success'}><CsTypography>{success}</CsTypography></Alert> : null}
                        {typeof errors === 'string'
                          ? <Alert color={'error'}><CsTypography>{errors}</CsTypography></Alert> : null}
                    </Box>

                    <Box sx={{ display: 'flex' }}>
                        <GButton fullWidth type={'submit'} loading={loading}>
                            <CsTypography weight={'bold'} color={'white.main'}>
                                Login
                            </CsTypography>
                        </GButton>
                    </Box>
                </Grid>
                <Grid item md={6} textAlign={'left'}>
                    <Image src={'/sample/about-1.png'} alt={''} height={500} width={500}/>
                </Grid>
            </Grid>
        </Box>
        <Footer mt={30}/>
    </>;
}
