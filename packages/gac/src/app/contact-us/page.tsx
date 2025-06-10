'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Footer from '@/components/pages/home/Footer';
import {
  Box, Divider, TextField, Grid,
} from '@mui/material';
import Header from '@/components/elements/AppBar/CsAppBar';
import { translate } from '@/lib/i18n';
import GButton from 'gac/src/components/elements/GButton/GButton';
import request from 'gac/src/services/request';
import { useTheme } from '@mui/material/styles';

export default function Booking() {
  const [loading, setLoading] = useState(false);
  const theme = useTheme();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const response = await request({
        method: 'POST',
        path: 'contact-us',
        data: {
          name: data.name,
          email: data.email,
          title: data.subject,
          message: data.message,
        },
      });
      alert(response.message);
    } catch (error:any) {
      alert(error.message);
    }
    setLoading(false);
  };

  return (
        <>
            <Box
                sx={{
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
                }}
            >
                <Box
                    sx={{
                      backgroundColor: '#02151BB2',
                      position: 'absolute',
                      top: 0,
                      height: '50vh;',
                      width: '100%',
                    }}
                >
                    <Header />
                    <CsTypography
                        size={'giant'}
                        color={'white.main'}
                        weight={'bold'}
                        textAlign={'center'}
                        component={'div'}
                    >
                        Contact Us
                    </CsTypography>
                </Box>
            </Box>
            <Box
                sx={{
                  padding: '6% 10% 0 10%',
                  position: 'relative',
                }}
            >
                <Grid container>
                    <Grid item md={6}>
                        <CsTypography weight={'bold'} size={'large'} color={'secondary.main'}>
                            Get In Touch
                        </CsTypography>
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <Grid container spacing={8} mt={5}>
                                <Grid md={12} item>
                                    <TextField
                                        type={'text'}
                                        variant="standard"
                                        label={<CsTypography>{translate('Your Name')}</CsTypography>}
                                        placeholder={translate('John')}
                                        color={'secondary'}
                                        fullWidth
                                        size={'medium'}
                                        {...register('name', { required: true })}
                                        error={!!errors.name}
                                        helperText={errors.name && 'Name is required'}
                                    />
                                </Grid>
                                <Grid md={12} item>
                                    <TextField
                                        type={'email'}
                                        variant="standard"
                                        label={<CsTypography>{translate('Email')}</CsTypography>}
                                        placeholder={translate('Email')}
                                        color={'secondary'}
                                        fullWidth
                                        size={'medium'}
                                        {...register('email', { required: true })}
                                        error={!!errors.email}
                                        helperText={errors.email && 'Email is required'}
                                    />
                                </Grid>
                                <Grid md={12} item>
                                    <TextField
                                        type={'text'}
                                        variant="standard"
                                        label={<CsTypography>{translate('Subject')}</CsTypography>}
                                        placeholder={translate('Subject')}
                                        color={'secondary'}
                                        fullWidth
                                        size={'medium'}
                                        {...register('subject', { required: true })}
                                        error={!!errors.subject}
                                        helperText={errors.subject && 'Subject is required'}
                                    />
                                </Grid>
                                <Grid md={12} item>
                                    <TextField
                                        variant="standard"
                                        label={<CsTypography>{translate('Message')}</CsTypography>}
                                        placeholder={translate('Message')}
                                        color={'secondary'}
                                        fullWidth
                                        size={'medium'}
                                        {...register('message', { required: true })}
                                        error={!!errors.message}
                                        helperText={errors.message && 'Message is required'}
                                        rows={6}
                                        multiline
                                    />
                                </Grid>
                            </Grid>
                            <Grid md={12} item mt={5}>
                                <GButton type="submit" fullWidth loading={loading}>
                                {translate('Submit')}
                                </GButton>
                            </Grid>
                        </form>
                    </Grid>
                    <Grid item md={6} textAlign={'right'}>
                        <Box
                            sx={{
                              display: 'inline-block',
                              height: '600px',
                              overflow: 'hidden',
                              backgroundBlendMode: 'overlay',
                              backgroundSize: 'cover',
                              position: 'relative',
                              width: '570px',
                              backgroundImage: 'url("/sample/seamless.png")',
                              '&::before': {
                                content: '""',
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                backgroundColor: `${theme.palette.secondary.main}ed`,
                              },
                            }}
                        >
                            <Box
                                sx={{
                                  padding: '6% 10% 0 10%',
                                  position: 'relative',
                                  textAlign: 'left',
                                }}
                            >
                                <CsTypography color={'primary.main'} size={'medium'} weight={'bold'}>
                                    Contact
                                </CsTypography>
                                <Box mb={4} />
                                <CsTypography color={'white.main'} size={'extraSmall'}>
                                    Global Airport Concierge offers an extensive range of passenger services, each individually
                                    designed to make your airport experience smooth and stress free.
                                </CsTypography>
                                <Box mb={4} />
                                <CsTypography color={'white.main'} size={'extraSmall'}>
                                    A representative will endeavour to respond to your inquiry within 24 hours
                                </CsTypography>
                                <Divider sx={{ my: 4, backgroundColor: 'primary.main' }} />
                                <CsTypography color={'primary.main'} size={'extraSmall'} weight={'bold'}>
                                    Call us
                                </CsTypography>
                                <Box mb={4} />
                                <CsTypography color={'white.main'} size={'extraSmall'} weight={'bold'}>
                                 <div className="htl"> US: +1-866-662-4952
                                    <br />
                                    UK: +44-8000-124-007
                                    <br />
                                    IN: +91-000-800-919-0604
                                    </div>

                                    
                                   
                                </CsTypography>
                                <Divider sx={{ my: 4, backgroundColor: 'primary.main' }} />
                                <CsTypography color={'primary.main'} size={'extraSmall'} weight={'bold'}>
                                    Email
                                </CsTypography>
                                <Box mb={4} />
                                <CsTypography color={'white.main'} size={'extraSmall'} weight={'bold'}>
                                    <div className="htl">
                                    customerservices@globalairportconcierge.com
                                    </div>
                                    
                                </CsTypography>
                                <Divider sx={{ my: 4, backgroundColor: 'primary.main' }} />
                                <CsTypography color={'primary.main'} size={'extraSmall'} weight={'bold'}>
                                    Website
                                </CsTypography>
                                <Box mb={4} />
                                <CsTypography color={'white.main'} size={'extraSmall'} weight={'bold'}>
                                    www.globalairportconcierge.cn
                                </CsTypography>
                            </Box>
                        </Box>
                    </Grid>
                </Grid>
            </Box>
            <Footer mt={30} />
        </>
  );
}
